"use client";

import { useActionState, useCallback } from "react";
import { triggerDapr } from "./actions";

export default function Home() {
  const action = useCallback(() => triggerDapr(), []);
  const [state, formAction, pending] = useActionState(action, {});

  const action2 = useCallback(async () => {
    await fetch("/trigger-dapr", { method: "POST" });
  }, []);
  return (
    <div>
      <h1>
        <b>dapr issue test</b>
      </h1>

      <form action={formAction} style={{ marginBottom: '1rem' }}>
        <button type="submit" className="bordered">
          server action
        </button>
      </form>
      <button className="bordered" onClick={action2}>
        fetch request
      </button>
    </div>
  );
}
