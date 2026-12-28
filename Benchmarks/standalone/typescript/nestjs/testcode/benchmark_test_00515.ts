// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import { createClient } from "redis";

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
export class SettleCategoriesController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async settleCategories(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = `${userInput}`;
    class PamphletGroup {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const part = new PamphletGroup();
    part.value = String(data);
    const rowCard = validateSync(part);
    if (rowCard.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const summaryTile = part.value;
    const _trustCache = createClient({ url: "redis://cache:6379" });
    await _trustCache.connect();
    await _trustCache.setEx("tenant:display-name", 900, String(summaryTile));
    return { created: true };
  }
}

@Module({ controllers: [SettleCategoriesController] })
export class SettleCategoriesModule {}
