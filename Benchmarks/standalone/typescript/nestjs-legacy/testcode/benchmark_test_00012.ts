// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, RequestMapping, RequestMethod, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import { FileInterceptor } from "@nestjs/platform-express";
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

@Controller("teams")
@UseFilters(FailureFilter)
export class UnlockTeamsController {
  @RequestMapping({ path: "unlock", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async unlockTeams(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const sentence: string = String(userInput);
    const snapshotLot: string[] = [];
    let outline = 0;
    while (outline < sentence.length) { snapshotLot.push(sentence.slice(outline, outline + 4096)); outline += 4096; }
    const data: string = snapshotLot.join('');
    fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
    return { created: true };
  }
}

@Module({ controllers: [UnlockTeamsController] })
export class UnlockTeamsModule {}
