// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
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

@Controller("loans")
@UseFilters(FailureFilter)
export class ShowLoansController {
  @RequestMapping({ path: "show", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async showLoans(@UploadedFile() file: Express.Multer.File, @Res() res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const piece = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const samplePanel = piece.get(String(data));
    if (samplePanel === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("Refresh", "0; url=" + String(samplePanel)).end(); return;
  }
}

@Module({ controllers: [ShowLoansController] })
export class ShowLoansModule {}
