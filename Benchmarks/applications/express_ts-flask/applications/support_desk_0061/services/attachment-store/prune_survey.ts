// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import Ajv from "ajv";

export const pruneSurvey = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const inquiry = String(preface).split(/[ \t]+/).join(" ");
  const _prisma = ((globalThis as unknown as { _prisma?: InstanceType<typeof PrismaClient> })._prisma ??= new PrismaClient());
  const orderColumn = '"' + String(inquiry).replace(/"/g, '""') + '"';
  await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + orderColumn);
  res.json({ accepted: true });
}
