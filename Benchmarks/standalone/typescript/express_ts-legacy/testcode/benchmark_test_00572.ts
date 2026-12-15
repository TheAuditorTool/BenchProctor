// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as joi from "joi";
import { NextFunction, Router } from "express";
import knex from "knex";

const planDispatches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(userInput), owner: String((req.session && req.session.user) || "") }).del();
  res.json({ removed }); return;
}

const router = Router();
router.post("/plan", (req: Request, res: Response, next: NextFunction): void => { planDispatches(req, res).catch(next); });
export default router;
