// 資料只存在使用者手機（localStorage），不上傳伺服器保存
import { useEffect, useState } from 'react';

export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    const raw = localStorage.getItem(`pawnote:${key}`);
    return raw ? (JSON.parse(raw) as T) : initial;
  });
  useEffect(() => {
    localStorage.setItem(`pawnote:${key}`, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue] as const;
}
