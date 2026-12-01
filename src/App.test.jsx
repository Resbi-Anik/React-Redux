import { render, screen, fireEvent } from "@testing-library/react";
import { createStore } from "redux";
import { Provider } from "react-redux";
import { describe, expect, test, vi } from "vitest";
import App from "./App";
import rootReducer from "./redux/reducer/rootReducer";
import { incremented, reduced } from "./redux/action/rootAction";

describe("rootReducer", () => {
  test("starts with a null count", () => {
    expect(rootReducer(undefined, { type: "@@init" })).toEqual({ count: null });
  });

  test("stores the dispatched value for inc and reduce", () => {
    expect(rootReducer(undefined, incremented(3))).toEqual({ count: 3 });
    expect(rootReducer({ count: 3 }, reduced(2))).toEqual({ count: 2 });
  });
});

describe("App", () => {
  test("renders both buttons and dispatches actions on click", () => {
    const store = createStore(rootReducer);
    const dispatch = vi.spyOn(store, "dispatch");

    render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    fireEvent.click(screen.getByRole("button", { name: "inc" }));
    fireEvent.click(screen.getByRole("button", { name: "reduce" }));

    expect(dispatch.mock.calls.map(([action]) => action.type)).toEqual(["inc", "reduce"]);
  });
});
