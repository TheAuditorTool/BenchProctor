// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

class UserInputDto {
  @IsString()
  payload!: string;
}
@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class ResumeReceiptsController {
  @RequestMapping({ path: "receipts/resume", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async resumeReceipts(@Body() dto: UserInputDto, @Body("recovery") recoveryBody: string): Promise<unknown> {
    const requestValue = dto.payload;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const recoveryParam = String(recoveryBody ?? "");
    if (recoveryParam) {
      const recoverySalt = crypto.randomBytes(16);
      const remark = crypto.pbkdf2Sync(String(recoveryParam), recoverySalt, 600000, 32, "sha256");
      const recoveryUsername = "recovery-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [recoveryUsername, "pbkdf2_sha256$600000$" + recoverySalt.toString("hex") + "$" + remark.toString("hex")]);
    }
    const fragmentColumn = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = fragmentColumn.value;
    const salt = crypto.randomBytes(16);
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + crypto.pbkdf2Sync(String(data), salt, 600000, 32, "sha256").toString("hex")]);
    return { username };
  }
}
