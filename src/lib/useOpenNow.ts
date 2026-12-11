import { useEffect, useState } from 'react';
import { brand } from '../content/site';

function minutesNow(timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === 'hour')?.value);
  const m = Number(parts.find((p) => p.type === 'minute')?.value);
  return (h % 24) * 60 + m;
}
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
const isOpen = () => {
  const now = minutesNow(brand.hours.timeZone);
  return now >= toMin(brand.hours.open) && now < toMin(brand.hours.close);
};

/** Whether HUNA is open right now (Marrakech time), refreshed every minute. */
export function useOpenNow() {
  const [open, setOpen] = useState<boolean>(isOpen);
  useEffect(() => {
    const id = setInterval(() => setOpen(isOpen()), 60_000);
    return () => clearInterval(id);
  }, []);
  return open;
}
