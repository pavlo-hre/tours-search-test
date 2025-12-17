import { store } from "@/app/store";
import type { AppDispatch, RootState } from "@/app/store";

export abstract class BaseReduxService {
  protected static get dispatch(): AppDispatch {
    return store.dispatch;
  }

  protected static get state(): RootState {
    return store.getState();
  }
}
