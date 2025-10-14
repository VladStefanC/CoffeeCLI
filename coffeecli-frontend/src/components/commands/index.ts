import type { FC } from "react";
import { Help } from "./Help";
import { Recipes } from "./Recipes";
import Login from "./Login";
import Logout from "./Logout";
import { Register } from "./Register";
import { Favorites } from "./Favorites";
import { NotFound } from "./NotFound";

type CommandEntry = {
  component: FC;
  mode?: "append" | "replace";
  requiresAuth?:boolean;
  hideWhenAuth?: boolean;
  hidePrompt?: boolean;
};

// This is a lookup table for terminal commands
export const COMMANDS: Record<string, CommandEntry> = {
  help: { component: Help, mode: "append", requiresAuth: false},
  recipes: { component: Recipes, mode: "replace", requiresAuth: false, hidePrompt: true},
  login: { component: Login, mode: "replace" , hideWhenAuth: true, hidePrompt: true},
  logout: { component: Logout, mode: "append" , requiresAuth: true, hidePrompt: true},
  register: { component: Register, mode: "replace" ,requiresAuth: false, hideWhenAuth: true, hidePrompt:true},
  favorites: { component: Favorites, mode: "replace" , requiresAuth: true},
  default: { component: NotFound, mode: "append" },
};
