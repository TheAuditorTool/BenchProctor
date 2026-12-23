// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Req, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Request, Response } from "express";
import * as nodeUtil from "util";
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
export class TransferBranchesController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async transferBranches(@UploadedFile() file: Express.Multer.File, @Req() req: Request): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = nodeUtil.format("%s", userInput);
    const fragment = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    req.session.data = String(fragment);
    return { created: true };
  }
}

@Module({ controllers: [TransferBranchesController] })
export class TransferBranchesModule {}
