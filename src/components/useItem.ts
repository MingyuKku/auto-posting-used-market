"use client";

import { useEffect, useState } from "react";
import { getItem } from "@/lib/data";
import type { Item } from "@/lib/types";
import { errorMessage } from "./ui";

export function useItem(id: string) {
  const [item, setItem] = useState<Item>();
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let alive = true;
    getItem(id).then(
      (next) => alive && setItem(next),
      (e) => alive && setError(errorMessage(e)),
    );
    return () => {
      alive = false;
    };
  }, [id, version]);

  /** 바꾼 뒤 다시 읽는다. 실패하면 화면에 알린다. */
  async function change(action: () => Promise<void>) {
    setError("");
    try {
      await action();
      setVersion((v) => v + 1);
    } catch (e) {
      setError(errorMessage(e));
    }
  }

  return { item, error, change };
}
