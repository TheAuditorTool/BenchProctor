// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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

@Controller("rosters")
@UseFilters(FailureFilter)
export class UnlockRostersController {
  @Post("unlock")
  @UseInterceptors(FileInterceptor("file"))
  async unlockRosters(@UploadedFile() file: Express.Multer.File, @Query("theme") themeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const portion = String(themeQuery ?? "light");
    if (!/^[a-zA-Z0-9_.%]+$/.test(portion)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Theme", portion);
    const snapshotLot = userInput;
    const data = (snapshotLot && snapshotLot.length > 0) ? snapshotLot : 'default';
    childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
