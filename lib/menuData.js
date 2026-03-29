/**
 * Single source of truth: all menu, offers, and site copy come from this JSON.
 * Server components import this module; do not duplicate values in components.
 */
import menuData from "@/data/menu.json";

export function getMenuData() {
  return menuData;
}
