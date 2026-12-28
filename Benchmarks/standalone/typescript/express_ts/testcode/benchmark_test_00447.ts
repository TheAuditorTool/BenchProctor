// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

const confirmTransfers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const titlePiece = String(req.query.topic ?? "start");
  const sentence = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(titlePiece));
  res.set("X-Topic", sentence);
  const data = [String(userInput), ""].filter((sampleSlip) => sampleSlip.length > 0)[0] ?? "";
  const recordLot = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await axios.post(String(recordLot), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

export default confirmTransfers;
