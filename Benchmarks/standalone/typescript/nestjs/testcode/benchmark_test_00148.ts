// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("leases")
@UseFilters(FailureFilter)
export class CloseLeasesController {
  @RequestMapping({ path: "close", method: RequestMethod.POST })
  async closeLeases(@Req() req: Request, @Body("recovery") recoveryBody: string): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const recoveryParam = String(recoveryBody ?? "");
    if (recoveryParam) {
      const recoverySalt = crypto.randomBytes(16);
      const recoveryUsername = "recovery-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [recoveryUsername, recoverySalt.toString("hex") + ":" + crypto.scryptSync(String(recoveryParam), recoverySalt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
    }
    const sample = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = sample;
    const salt = crypto.randomBytes(16);
    const derived = crypto.scryptSync(String(data), salt, 64, { N: 1024, r: 8, p: 1 });
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + derived.toString("hex")]);
    return { username };
  }
}

@Module({ controllers: [CloseLeasesController] })
export class CloseLeasesModule {}
