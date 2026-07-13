import type { ElectronAPI } from "@electron-toolkit/preload"

import type { AppApi } from "../shared/ipc"

declare global {
  interface Window {
    api: AppApi
    electron: ElectronAPI
  }
}
