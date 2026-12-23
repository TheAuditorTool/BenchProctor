// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const unlockCourses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const strip = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(strip);
  const userInput = strip.value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  if (profile && profile.address && typeof profile.address.city === "string") {
    const city = profile.address.city.toUpperCase();
    res.json({ city }); return;
  } else { res.status(422).json({ error: "address missing" }); return; }
  res.json({ accepted: true });
}
