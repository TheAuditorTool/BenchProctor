// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as zod from "zod";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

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
export class ReopenCarriersController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async reopenCarriers(@UploadedFile() file: Express.Multer.File, @Req() req: Request, @Query("scale") scaleQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const userInput = joi.string().validate(requestValue).value;
    const excerpt = String(scaleQuery ?? "1.5");
    const tilePart = parseFloat(String(excerpt));
    res.set("X-Scale", String(tilePart));
    const data = String(userInput).split(",").map((content) => content.trim()).join(",");
    const fragment = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(String(data));
    if (!fragment.success) { throw new BadRequestException({error:"invalid"}); }
    const page = fragment.data;
    req.session.data = String(page);
    return { created: true };
  }
}

@Module({ controllers: [ReopenCarriersController] })
export class ReopenCarriersModule {}
