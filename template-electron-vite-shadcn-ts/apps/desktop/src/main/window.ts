import path from "node:path"

import { is } from "@electron-toolkit/utils"
import { BrowserWindow, shell } from "electron"

export const createWindow = () => {
  const mainWindow = new BrowserWindow({
    height: 768,
    minHeight: 480,
    minWidth: 640,
    show: false,
    width: 1024,
    // Frameless-inset title bar on macOS; native title bar elsewhere.
    ...(process.platform === "darwin" ? { titleBarStyle: "hiddenInset" } : {}),
    webPreferences: {
      preload: path.join(import.meta.dirname, "preload.js")
    }
  })

  // Avoid a white flash by showing the window only once the renderer is ready.
  mainWindow.on("ready-to-show", () => {
    mainWindow.show()
  })

  // Open external links in the user's browser instead of a new Electron window.
  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: "deny" }
  })

  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL)
  } else {
    mainWindow.loadFile(
      path.join(
        import.meta.dirname,
        `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`
      )
    )
  }

  if (is.dev) {
    mainWindow.webContents.openDevTools({ mode: "undocked" })
  }

  return mainWindow
}
