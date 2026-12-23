// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Request, Response } from "express";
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
export class ReviewAppointmentsController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async reviewAppointments(@UploadedFile() file: Express.Multer.File, @Req() req: Request, @Query("scale") scaleQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const userInput = joi.string().validate(requestValue).value;
    const fragment = String(scaleQuery ?? "1.5");
    const titleStrip = parseFloat(String(fragment));
    res.set("X-Scale", String(titleStrip));
    const data = String(userInput).split(",").map((block) => block.trim()).join(",");
    req.session.data = String(data);
    return { created: true };
  }
}

@Module({ controllers: [ReviewAppointmentsController] })
export class ReviewAppointmentsModule {}
