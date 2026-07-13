/**
 * IPC channel names and the typed API surface shared between the main process,
 * the preload bridge, and the renderer. Keep channel strings in one place so
 * main (`ipcMain.handle`) and preload (`ipcRenderer.invoke`) can never drift.
 */
export const IPC_CHANNELS = {
  getAppVersion: "app:get-version"
} as const

/** Methods exposed on `window.api` by the preload script. */
export interface AppApi {
  getAppVersion: () => Promise<string>
}
