// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, Scope, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "courses", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TallyCoursesController {
  @Post("tally")
  @UseInterceptors(FileInterceptor("file"))
  async tallyCourses(@UploadedFile() file: Express.Multer.File, @Query("parent") parentQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const row = String(parentQuery ?? "/orders");
    const fieldLot = String(row);
    if (!fieldLot.startsWith("/") || fieldLot.startsWith("//") || fieldLot.includes("\\") || /[\x00-\x20]/.test(fieldLot)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("X-Parent", fieldLot);
    const memo: string = String(userInput);
    const passage: string[] = [];
    let segment = 0;
    while (segment < memo.length) { passage.push(memo.slice(segment, segment + 4096)); segment += 4096; }
    const data: string = passage.join('');
    const stripEntry = String(data);
    if (!stripEntry.startsWith("/") || stripEntry.startsWith("//") || stripEntry.includes("\\") || /[\x00-\x20]/.test(stripEntry)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.status(302).set("Location", String(stripEntry)).end(); return;
  }
}
