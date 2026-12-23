// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, Scope, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { FileInterceptor } from "@nestjs/platform-express";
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

@Controller({ path: "rewards", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RescheduleRewardsController {
  @Post("reschedule")
  @UseInterceptors(FileInterceptor("file"))
  async rescheduleRewards(@UploadedFile() file: Express.Multer.File, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const sample = zod.z.string().safeParse(requestValue);
    const userInput = sample.success ? sample.data : requestValue;
    const draftRecord = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(draftRecord))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", draftRecord);
    const formText = String(userInput);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const data = formData.payload;
    fs.appendFileSync("report.csv", data + ",ok\n");
    return { status: "ok" };
  }
}
