import { electronAPI } from "@electron-toolkit/preload"
import { contextBridge, ipcRenderer } from "electron"

import { IPC_CHANNELS } from "../shared/ipc"
import type { AppApi } from "../shared/ipc"

// Typed, minimal API surface exposed to the renderer as `window.api`.
const api: AppApi = {
  getAppVersion: () => ipcRenderer.invoke(IPC_CHANNELS.getAppVersion)
}

// With context isolation on (the default) expose through the context bridge;
// otherwise fall back to attaching directly to `window`.
if (process.contextIsolated) {
  contextBridge.exposeInMainWorld("electron", electronAPI)
  contextBridge.exposeInMainWorld("api", api)
} else {
  window.electron = electronAPI
  window.api = api
}
