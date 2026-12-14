import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale } from ".";

export async function getLocale() {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}
