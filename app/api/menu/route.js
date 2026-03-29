import { NextResponse } from "next/server";
import { getMenuData } from "@/lib/menuData";

/** Serves full menu JSON for client-side fetch if needed. Data originates from /data/menu.json. */
export function GET() {
  return NextResponse.json(getMenuData());
}
