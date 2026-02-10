import type { Module } from "../../types";
import { modulesPack01 } from "./modules-pack-01";
import { modulesPack02 } from "./modules-pack-02";
import { modulesPack03 } from "./modules-pack-03";
import { modulesPack04 } from "./modules-pack-04";
import { modulesPack05 } from "./modules-pack-05";
import { modulesPack06 } from "./modules-pack-06";
import { modulesPack07 } from "./modules-pack-07";
import { modulesPack08 } from "./modules-pack-08";
import { modulesPack09 } from "./modules-pack-09";
import { modulesPack10 } from "./modules-pack-10";

export const modules: Module[] = [
  ...modulesPack01,
  ...modulesPack02,
  ...modulesPack03,
  ...modulesPack04,
  ...modulesPack05,
  ...modulesPack06,
  ...modulesPack07,
  ...modulesPack08,
  ...modulesPack09,
  ...modulesPack10,
];
