import { electronApp, optimizer } from "@electron-toolkit/utils"
import { app, BrowserWindow, ipcMain } from "electron"
import started from "electron-squirrel-startup"

import { IPC_CHANNELS } from "../shared/ipc"
import { createWindow } from "./window"

// Quit when the Squirrel installer launches the app to (un)install shortcuts.
if (started) {
  app.quit()
}

app.on("ready", () => {
  // Set the Windows App User Model ID so notifications/taskbar grouping work.
  electronApp.setAppUserModelId("com.electron.app")

  // Enable F12 devtools + Cmd/Ctrl+R reload in dev, disable them in production.
  app.on("browser-window-created", (_event, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // Example IPC handler wired through src/shared/ipc.ts (main -> preload -> renderer).
  ipcMain.handle(IPC_CHANNELS.getAppVersion, () => app.getVersion())

  createWindow()

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit()
  }
})
