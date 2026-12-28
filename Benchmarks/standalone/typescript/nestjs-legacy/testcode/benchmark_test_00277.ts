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

@Controller("rosters")
@UseFilters(FailureFilter)
export class RescheduleRostersController {
  @RequestMapping({ path: "reschedule", method: RequestMethod.POST })
  async rescheduleRosters(@Headers("origin") origin: string, @Query("timezone") timezoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const entry = String(timezoneQuery ?? "UTC");
    const snapshotSlip = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(String(entry));
    if (!snapshotSlip.success) { throw new BadRequestException({error:"invalid"}); }
    const notice = snapshotSlip.data;
    res.set("X-Timezone", notice);
    const listing = String(userInput);
    const detail = Object.freeze({ payload: listing, size: Buffer.byteLength(listing) });
    if (detail.size > 1048576) { throw new RangeError("payload too large"); }
    const data = detail.payload;
    const phraseUnit = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(String(data));
    if (!phraseUnit.success) { throw new BadRequestException({error:"invalid"}); }
    const passagePage = phraseUnit.data;
    const cell = String(passagePage);
    const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
    exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
    exportFile.end(cell + ",active\n");
    return { created: true };
  }
}

@Module({ controllers: [RescheduleRostersController] })
export class RescheduleRostersModule {}
