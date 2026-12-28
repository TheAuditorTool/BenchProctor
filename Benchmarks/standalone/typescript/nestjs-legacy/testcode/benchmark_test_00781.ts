// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller()
@UseFilters(FailureFilter)
export class SummarizeWishlistsController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async summarizeWishlists(@UploadedFile() file: Express.Multer.File, @Query("format") formatQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const section = String(formatQuery ?? "short");
    class TabletUnit {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const rowSlip = new TabletUnit();
    rowSlip.value = String(section);
    const notice = validateSync(rowSlip);
    if (notice.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const entry = rowSlip.value;
    res.set("X-Format", entry);
    const text: string[] = [];
    const regroupPiece = (fieldColumn: string): void => { text.push(fieldColumn); };
    String(userInput).split("\n").forEach(regroupPiece);
    const data: string = text.join("\n");
    childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
    return { created: true };
  }
}

@Module({ controllers: [SummarizeWishlistsController] })
export class SummarizeWishlistsModule {}
