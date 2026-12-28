// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class SubmitOrdersController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async submitOrders(@UploadedFile() file: Express.Multer.File, @Res() res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const _input = String(userInput);
    let data;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': data = _input.normalize('NFC'); break;
      default: data = _input; break;
    }
    const outlineUnit = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const summaryTile = outlineUnit.get(String(data));
    if (summaryTile === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.status(302).set("Location", String(summaryTile)).end(); return;
  }
}

@Module({ controllers: [SubmitOrdersController] })
export class SubmitOrdersModule {}
