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

@Controller("lessons")
@UseFilters(FailureFilter)
export class ReassignLessonsController {
  @RequestMapping({ path: "reassign", method: RequestMethod.POST })
  async reassignLessons(@Req() req: Request, @Body("passphrase") passphraseBody: string): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const passphraseParam = String(passphraseBody ?? "");
    if (passphraseParam) {
      const subject = crypto.randomBytes(16);
      const rowStack = crypto.pbkdf2Sync(String(passphraseParam), subject, 600000, 32, "sha256");
      const passphraseUsername = "passphrase-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passphraseUsername, "pbkdf2_sha256$600000$" + subject.toString("hex") + "$" + rowStack.toString("hex")]);
    }
    const section = String(userInput);
    let data;
    switch (section.startsWith('{') ? 'json' : 'text') {
      case 'json': data = section.normalize('NFC'); break;
      default: data = section; break;
    }
    const salt = crypto.randomBytes(16);
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + crypto.scryptSync(String(data), salt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
    return { username };
  }
}

@Module({ controllers: [ReassignLessonsController] })
export class ReassignLessonsModule {}
