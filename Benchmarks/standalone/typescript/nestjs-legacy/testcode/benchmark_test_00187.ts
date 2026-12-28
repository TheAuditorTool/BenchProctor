// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("agreements")
@UseFilters(FailureFilter)
export class NotifyAgreementsController {
  @RequestMapping({ path: "notify", method: RequestMethod.POST })
  async notifyAgreements(@Headers("origin") origin: string, @Query("timezone") timezoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const subject = String(timezoneQuery ?? "UTC");
    const titlePage = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(String(subject));
    if (!titlePage.success) { throw new BadRequestException({error:"invalid"}); }
    const entry = titlePage.data;
    res.set("X-Timezone", entry);
    const field = String(userInput);
    const detail = Object.freeze({ payload: field, size: Buffer.byteLength(field) });
    if (detail.size > 1048576) { throw new RangeError("payload too large"); }
    const data = detail.payload;
    const cell = String(data);
    const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
    exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
    exportFile.end(cell + ",active\n");
    return { created: true };
  }
}

@Module({ controllers: [NotifyAgreementsController] })
export class NotifyAgreementsModule {}
