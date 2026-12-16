Set fso = CreateObject("Scripting.FileSystemObject")
Set WshShell = CreateObject("WScript.Shell")
scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)
WshShell.CurrentDirectory = scriptDir
WshShell.Environment("PROCESS")("NO_BROWSER") = "1"
pythonwPath = "C:\Users\ASUS\AppData\Local\Programs\Python\Python313\pythonw.exe"
If Not fso.FileExists(pythonwPath) Then
  pythonwPath = "pythonw.exe"
End If
WshShell.Run """" & pythonwPath & """ """ & scriptDir & "\app.py""", 0, False
