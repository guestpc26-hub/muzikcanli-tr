'use strict';

/**
 * OMSI 2: Modern Edition — Multiplayer Socket.IO Namespace Handler
 * Can be mounted standalone (`server.js`) or inside `muzikcanli-tr` at `/otobus-oyunu/`.
 */

const ROOM_CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const DEFAULT_ROOM_CODE = 'DUNYA-1';
const MAX_PLAYERS_PER_ROOM = 64;
const MAX_RADIO_HISTORY = 40;
const STALE_PLAYER_MS = 30000;
const BATCH_INTERVAL_MS = 83; // ~12 Hz compact batch

const ALLOWED_MAPS = new Set([
  'full_world',
  'wiesbaden',
  'turkiye_map',
  'euro_mega',
  'spandau',
  'grundorf',
  'calais_duisburg',
  'tr_balkan',
  'alps_italy'
]);

const DEFAULT_ROOMS = [
  {
    code: 'DUNYA-1',
    name: '🌍 Tek Sunucu — Tam Harita (Otobüs + Tır + Araba)',
    mapId: 'full_world',
    year: 2025,
    month: 6,
    weather: 'clear',
    season: 'summer',
    hour: 13.5
  }
];

const DEFAULT_ROOM_CODES = new Set(DEFAULT_ROOMS.map((r) => r.code));
const DEFAULT_ROOM_ORDER = new Map(DEFAULT_ROOMS.map((r, i) => [r.code, i]));

function normalizeMapId(mapId) {
  return ALLOWED_MAPS.has(mapId) ? mapId : 'full_world';
}

function normalizeVehicleType(v) {
  if (v === 'truck' || v === 'car' || v === 'bus') return v;
  return 'bus';
}

function round2(value, fallback = 0) {
  return Math.round(finiteOr(value, fallback) * 100) / 100;
}

function generateRoomCode(existingRooms) {
  for (let attempt = 0; attempt < 40; attempt++) {
    let code = '';
    for (let i = 0; i < 5; i++) {
      code += ROOM_CODE_CHARS[Math.floor(Math.random() * ROOM_CODE_CHARS.length)];
    }
    if (!existingRooms.has(code)) return code;
  }
  return 'OM' + String(Date.now()).slice(-3);
}

function sanitizeText(value, fallback = '', maxLen = 40) {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.replace(/[\r\n\t<>]/g, ' ').trim();
  if (!cleaned) return fallback;
  return cleaned.slice(0, maxLen);
}

function finiteOr(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function createRoomObject(code, opts = {}, hostId = null) {
  const isDefault = DEFAULT_ROOM_CODES.has(code) || Boolean(opts.isDefault);
  const mapId = normalizeMapId(opts.mapId);
  const defaultYear = (mapId === 'full_world' || mapId === 'turkiye_map') ? 2025 : (mapId === 'spandau' || mapId === 'grundorf' ? 1989 : 2024);
  return {
    code,
    name: sanitizeText(opts.name, code === DEFAULT_ROOM_CODE ? '🌍 Tek Sunucu — Tam Harita (Otobüs + Tır + Araba)' : `Oda ${code}`, 64),
    isPrivate: Boolean(opts.isPrivate),
    isDefault,
    mapId,
    year: Math.round(clamp(finiteOr(opts.year, defaultYear), 1986, 2026)),
    month: Math.round(clamp(finiteOr(opts.month, mapId === 'spandau' ? 10 : 6), 1, 12)),
    weather: sanitizeText(opts.weather, 'clear', 16),
    season: sanitizeText(opts.season, mapId === 'spandau' ? 'autumn' : 'summer', 16),
    hour: clamp(finiteOr(opts.hour, 13.5), 0, 23.99),
    hostId,
    players: new Map(),
    radioHistory: [],
    createdAt: Date.now()
  };
}

function serializeWorldState(room) {
  return {
    roomCode: room.code,
    mapId: room.mapId,
    year: room.year,
    month: room.month,
    weather: room.weather,
    season: room.season,
    hour: room.hour,
    hostId: room.hostId
  };
}

function serializeRoomSummary(room) {
  return {
    code: room.code,
    name: room.name,
    isPrivate: room.isPrivate,
    isDefault: room.isDefault,
    mapId: room.mapId,
    year: room.year,
    month: room.month,
    weather: room.weather,
    season: room.season,
    hour: room.hour,
    hostId: room.hostId,
    playerCount: room.players.size,
    maxPlayers: MAX_PLAYERS_PER_ROOM
  };
}

function serializePlayer(player) {
  return {
    id: player.id,
    name: player.name,
    busId: player.busId,
    vehicleType: player.vehicleType,
    liveryId: player.liveryId,
    routeId: player.routeId,
    cargoId: player.state.cargoId,
    cargoName: player.state.cargoName,
    x: player.state.x,
    y: player.state.y,
    z: player.state.z,
    yaw: player.state.yaw,
    articulationAngleRad: player.state.articulationAngleRad,
    speedKmh: player.state.speedKmh,
    steerAngleRad: player.state.steerAngleRad,
    doors: player.state.doors,
    lightsOn: player.state.lightsOn,
    highBeamOn: player.state.highBeamOn,
    beaconOn: player.state.beaconOn,
    indicators: player.state.indicators,
    hazardOn: player.state.hazardOn,
    ibisLine: player.state.ibisLine,
    ibisDest: player.state.ibisDest,
    delaySec: player.state.delaySec,
    score: player.state.score,
    passengers: player.state.passengers,
    updatedAt: player.updatedAt
  };
}

function buildLeaderboard(room) {
  const list = Array.from(room.players.values()).map((p) => ({
    id: p.id,
    name: p.name,
    busId: p.busId,
    vehicleType: p.vehicleType,
    liveryId: p.liveryId,
    cargoName: p.state.cargoName || '',
    line: p.state.ibisLine || (p.vehicleType === 'truck' ? 'TIR' : (p.vehicleType === 'car' ? 'OTO' : '-')),
    dest: p.state.ibisDest || '',
    score: Math.round(finiteOr(p.state.score, 0)),
    delaySec: Math.round(finiteOr(p.state.delaySec, 0)),
    passengers: Math.round(finiteOr(p.state.passengers, 0)),
    speedKmh: Math.round(finiteOr(p.state.speedKmh, 0))
  }));
  list.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return Math.abs(a.delaySec) - Math.abs(b.delaySec);
  });
  return list;
}

function getPublicRoomList(rooms) {
  const list = [];
  for (const room of rooms.values()) {
    if (!room.isPrivate) {
      list.push(serializeRoomSummary(room));
    }
  }
  list.sort((a, b) => {
    if (a.isDefault !== b.isDefault) return a.isDefault ? -1 : 1;
    if (a.isDefault && b.isDefault) {
      const oa = DEFAULT_ROOM_ORDER.has(a.code) ? DEFAULT_ROOM_ORDER.get(a.code) : 99;
      const ob = DEFAULT_ROOM_ORDER.has(b.code) ? DEFAULT_ROOM_ORDER.get(b.code) : 99;
      if (oa !== ob) return oa - ob;
    }
    if (b.playerCount !== a.playerCount) return b.playerCount - a.playerCount;
    return a.name.localeCompare(b.name);
  });
  return list;
}

/**
 * Attaches the OMSI 2 multiplayer Socket.IO namespace to an existing Socket.IO server.
 * @param {import('socket.io').Server} io
 * @param {string} namespacePath
 */
function attachOmsiMultiplayer(io, namespacePath = '/omsi-mp') {
  const nsp = io.of(namespacePath);
  const rooms = new Map();
  const socketToRoom = new Map();

  // Always keep the single default unified public server (DUNYA-1) alive
  for (const def of DEFAULT_ROOMS) {
    rooms.set(def.code, createRoomObject(def.code, {
      name: def.name,
      isPrivate: false,
      isDefault: true,
      mapId: def.mapId,
      year: def.year,
      month: def.month,
      weather: def.weather,
      season: def.season,
      hour: def.hour
    }));
  }

  function broadcastRoomsList() {
    nsp.emit('rooms:list', getPublicRoomList(rooms));
  }

  function broadcastRoomPlayers(room) {
    const players = Array.from(room.players.values()).map(serializePlayer);
    nsp.to(room.code).emit('room:players', {
      roomCode: room.code,
      hostId: room.hostId,
      players
    });
    nsp.to(room.code).emit('leaderboard:update', {
      roomCode: room.code,
      entries: buildLeaderboard(room)
    });
  }

  function leaveCurrentRoom(socket) {
    const prevCode = socketToRoom.get(socket.id);
    if (!prevCode) return;
    socketToRoom.delete(socket.id);
    socket.leave(prevCode);

    const room = rooms.get(prevCode);
    if (!room) return;

    const removed = room.players.get(socket.id);
    const leftInfo = removed ? {
      id: removed.id,
      name: removed.name,
      vehicleType: removed.vehicleType,
      busId: removed.busId
    } : null;
    room.players.delete(socket.id);

    if (room.hostId === socket.id) {
      const nextPlayer = room.players.values().next().value;
      room.hostId = nextPlayer ? nextPlayer.id : null;
      if (room.hostId) {
        nsp.to(room.code).emit('world:state', serializeWorldState(room));
      }
    }

    if (leftInfo) {
      nsp.to(room.code).emit('player:left', leftInfo);
    }

    if (room.players.size === 0 && !room.isDefault) {
      rooms.delete(prevCode);
    } else {
      broadcastRoomPlayers(room);
    }
    broadcastRoomsList();
  }

  function joinRoomInternal(socket, room, cfg = {}) {
    leaveCurrentRoom(socket);

    const player = {
      id: socket.id,
      name: sanitizeText(cfg.playerName, 'Kaptan', 24),
      busId: sanitizeText(cfg.busId, 'ng272', 24),
      vehicleType: normalizeVehicleType(cfg.vehicleType),
      liveryId: sanitizeText(cfg.liveryId, 'bvg1989', 28),
      routeId: sanitizeText(cfg.routeId, 'line5_out', 28),
      updatedAt: Date.now(),
      state: {
        x: finiteOr(cfg.x, 520),
        y: finiteOr(cfg.y, 0),
        z: finiteOr(cfg.z, 2.8),
        yaw: finiteOr(cfg.yaw, -Math.PI / 2),
        articulationAngleRad: 0,
        speedKmh: 0,
        steerAngleRad: 0,
        doors: [0, 0, 0],
        lightsOn: false,
        highBeamOn: false,
        beaconOn: false,
        indicators: 0,
        hazardOn: false,
        cargoId: sanitizeText(cfg.cargoId, '', 24),
        cargoName: sanitizeText(cfg.cargoName, '', 40),
        ibisLine: '',
        ibisDest: '',
        delaySec: 0,
        score: 100,
        passengers: 0
      }
    };

    if (!room.hostId) {
      room.hostId = socket.id;
    }

    room.players.set(socket.id, player);
    socketToRoom.set(socket.id, room.code);
    socket.join(room.code);

    const players = Array.from(room.players.values()).map(serializePlayer);
    socket.to(room.code).emit('player:joined', {
      id: player.id,
      name: player.name,
      vehicleType: player.vehicleType,
      busId: player.busId,
      liveryId: player.liveryId,
      x: player.state.x,
      y: player.state.y,
      z: player.state.z,
      yaw: player.state.yaw,
      cargoId: player.state.cargoId,
      cargoName: player.state.cargoName,
      routeId: player.routeId,
      speedKmh: player.state.speedKmh,
      steerAngleRad: player.state.steerAngleRad,
      articulationAngleRad: player.state.articulationAngleRad,
      doors: player.state.doors,
      lightsOn: player.state.lightsOn,
      highBeamOn: player.state.highBeamOn,
      beaconOn: player.state.beaconOn,
      indicators: player.state.indicators,
      hazardOn: player.state.hazardOn,
      ibisLine: player.state.ibisLine,
      ibisDest: player.state.ibisDest,
      delaySec: player.state.delaySec,
      score: player.state.score,
      passengers: player.state.passengers
    });
    broadcastRoomPlayers(room);
    broadcastRoomsList();

    return { player, players };
  }

  // Periodic leaderboard & stale cleanup (every 4s)
  const interval = setInterval(() => {
    const now = Date.now();
    let roomsChanged = false;

    for (const room of rooms.values()) {
      if (room.players.size === 0) continue;

      let removedAny = false;
      for (const [sid, p] of room.players.entries()) {
        if (now - p.updatedAt > STALE_PLAYER_MS && !nsp.sockets.has(sid)) {
          const leftInfo = {
            id: p.id,
            name: p.name,
            vehicleType: p.vehicleType,
            busId: p.busId
          };
          room.players.delete(sid);
          socketToRoom.delete(sid);
          removedAny = true;
          nsp.to(room.code).emit('player:left', leftInfo);
          if (room.hostId === sid) {
            const nextP = room.players.values().next().value;
            room.hostId = nextP ? nextP.id : null;
          }
        }
      }

      if (removedAny) {
        roomsChanged = true;
        if (room.players.size === 0 && !room.isDefault) {
          rooms.delete(room.code);
          continue;
        }
        broadcastRoomPlayers(room);
      } else {
        nsp.to(room.code).emit('leaderboard:update', {
          roomCode: room.code,
          entries: buildLeaderboard(room)
        });
      }
    }

    if (roomsChanged) broadcastRoomsList();
  }, 4000);

  if (typeof interval.unref === 'function') interval.unref();

  // Periodic batched compact vehicle states (12 Hz) per active room — excludes sender echo
  const batchInterval = setInterval(() => {
    const ts = Date.now();
    for (const room of rooms.values()) {
      if (room.players.size < 2) continue;
      const allStates = [];
      for (const p of room.players.values()) {
        allStates.push({
          id: p.id,
          name: p.name,
          busId: p.busId,
          vehicleType: p.vehicleType,
          liveryId: p.liveryId,
          routeId: p.routeId,
          ...p.state
        });
      }
      for (const recipientId of room.players.keys()) {
        const others = allStates.filter((s) => s.id !== recipientId);
        if (others.length > 0) {
          nsp.to(recipientId).emit('bus:states', { roomCode: room.code, ts, states: others });
        }
      }
    }
  }, BATCH_INTERVAL_MS);

  if (typeof batchInterval.unref === 'function') batchInterval.unref();

  nsp.on('connection', (socket) => {
    // Immediately send current public room list
    socket.emit('rooms:list', getPublicRoomList(rooms));

    socket.on('rooms:list', (ack) => {
      const list = getPublicRoomList(rooms);
      socket.emit('rooms:list', list);
      if (typeof ack === 'function') ack({ ok: true, rooms: list });
    });

    socket.on('room:create', (payload = {}, ack) => {
      const code = generateRoomCode(rooms);
      const room = createRoomObject(code, payload, socket.id);
      rooms.set(code, room);

      const { player, players } = joinRoomInternal(socket, room, payload);
      const res = {
        ok: true,
        roomCode: code,
        playerId: player.id,
        room: serializeRoomSummary(room),
        players,
        radioHistory: room.radioHistory
      };
      if (typeof ack === 'function') ack(res);
    });

    socket.on('room:join', (payload = {}, ack) => {
      const rawCode = sanitizeText(payload.roomCode, DEFAULT_ROOM_CODE, 16).toUpperCase();
      let room = rooms.get(rawCode);
      if (!room) {
        if (typeof ack === 'function') ack({ ok: false, error: 'Oda bulunamadı / Room not found' });
        return;
      }
      if (room.players.size >= MAX_PLAYERS_PER_ROOM) {
        if (typeof ack === 'function') ack({ ok: false, error: 'Oda dolu / Room is full' });
        return;
      }

      const { player, players } = joinRoomInternal(socket, room, payload);
      const res = {
        ok: true,
        roomCode: room.code,
        playerId: player.id,
        room: serializeRoomSummary(room),
        players,
        radioHistory: room.radioHistory
      };
      if (typeof ack === 'function') ack(res);
    });

    socket.on('room:leave', (ack) => {
      leaveCurrentRoom(socket);
      if (typeof ack === 'function') ack({ ok: true });
    });

    socket.on('bus:state', (payload) => {
      const code = socketToRoom.get(socket.id);
      if (!code || !payload || typeof payload !== 'object') return;
      const room = rooms.get(code);
      if (!room) return;
      const player = room.players.get(socket.id);
      if (!player) return;

      player.updatedAt = Date.now();
      if (payload.busId) player.busId = sanitizeText(payload.busId, player.busId, 24);
      if (payload.vehicleType) player.vehicleType = normalizeVehicleType(payload.vehicleType);
      if (payload.liveryId) player.liveryId = sanitizeText(payload.liveryId, player.liveryId, 28);
      if (payload.routeId) player.routeId = sanitizeText(payload.routeId, player.routeId, 28);

      const doorsArr = Array.isArray(payload.doors)
        ? payload.doors.slice(0, 4).map((d) => clamp(finiteOr(d, 0), 0, 1))
        : player.state.doors;

      player.state = {
        x: round2(payload.x, player.state.x),
        y: round2(payload.y, player.state.y),
        z: round2(payload.z, player.state.z),
        yaw: round2(payload.yaw, player.state.yaw),
        articulationAngleRad: round2(clamp(finiteOr(payload.articulationAngleRad, 0), -1.35, 1.35)),
        speedKmh: round2(clamp(finiteOr(payload.speedKmh, 0), -60, 280)),
        steerAngleRad: round2(clamp(finiteOr(payload.steerAngleRad, 0), -1.1, 1.1)),
        doors: doorsArr,
        lightsOn: Boolean(payload.lightsOn),
        highBeamOn: Boolean(payload.highBeamOn),
        beaconOn: Boolean(payload.beaconOn),
        indicators: clamp(Math.round(finiteOr(payload.indicators, 0)), -1, 1),
        hazardOn: Boolean(payload.hazardOn),
        cargoId: sanitizeText(payload.cargoId, player.state.cargoId || '', 24),
        cargoName: sanitizeText(payload.cargoName, player.state.cargoName || '', 40),
        ibisLine: sanitizeText(payload.ibisLine, '', 10),
        ibisDest: sanitizeText(payload.ibisDest, '', 32),
        delaySec: clamp(Math.round(finiteOr(payload.delaySec, 0)), -3600, 3600),
        score: clamp(Math.round(finiteOr(payload.score, 0)), 0, 10000),
        passengers: clamp(Math.round(finiteOr(payload.passengers, 0)), 0, 200)
      };
      // Note: duplicate immediate `bus:update` removed — single 12 Hz `bus:states` batch eliminates lag!
    });

    socket.on('radio:send', (payload = {}, ack) => {
      const code = socketToRoom.get(socket.id);
      if (!code) {
        if (typeof ack === 'function') ack({ ok: false, error: 'Not in a room' });
        return;
      }
      const room = rooms.get(code);
      const player = room && room.players.get(socket.id);
      if (!room || !player) return;

      const text = sanitizeText(payload.text, '', 180);
      if (!text) return;

      const msg = {
        id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        senderId: player.id,
        senderName: player.name,
        busId: player.busId,
        line: player.state.ibisLine || '',
        text,
        ts: Date.now()
      };

      room.radioHistory.push(msg);
      if (room.radioHistory.length > MAX_RADIO_HISTORY) {
        room.radioHistory.shift();
      }

      nsp.to(code).emit('radio:message', msg);
      if (typeof ack === 'function') ack({ ok: true, message: msg });
    });

    socket.on('world:update', (payload = {}, ack) => {
      const code = socketToRoom.get(socket.id);
      if (!code) return;
      const room = rooms.get(code);
      if (!room) return;
      if (room.hostId && room.hostId !== socket.id) {
        if (typeof ack === 'function') ack({ ok: false, error: 'Only host can change world state' });
        return;
      }

      if (ALLOWED_MAPS.has(payload.mapId)) room.mapId = payload.mapId;
      if (payload.year !== undefined) room.year = Math.round(clamp(finiteOr(payload.year, room.year), 1986, 2026));
      if (payload.month !== undefined) room.month = Math.round(clamp(finiteOr(payload.month, room.month), 1, 12));
      if (payload.weather) room.weather = sanitizeText(payload.weather, room.weather, 16);
      if (payload.season) room.season = sanitizeText(payload.season, room.season, 16);
      if (payload.hour !== undefined) room.hour = clamp(finiteOr(payload.hour, room.hour), 0, 23.99);

      const state = serializeWorldState(room);
      nsp.to(code).emit('world:state', state);
      broadcastRoomsList();
      if (typeof ack === 'function') ack({ ok: true, world: state });
    });

    socket.on('leaderboard:update', (ack) => {
      const code = socketToRoom.get(socket.id);
      const room = code ? rooms.get(code) : null;
      const entries = room ? buildLeaderboard(room) : [];
      if (typeof ack === 'function') ack({ ok: true, entries });
      socket.emit('leaderboard:update', { roomCode: code || null, entries });
    });

    socket.on('disconnect', () => {
      leaveCurrentRoom(socket);
    });
  });

  return {
    namespace: nsp,
    rooms,
    getPublicRooms: () => getPublicRoomList(rooms),
    dispose: () => {
      clearInterval(interval);
      clearInterval(batchInterval);
    }
  };
}

module.exports = { attachOmsiMultiplayer };
