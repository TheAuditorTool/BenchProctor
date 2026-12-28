// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import * as nodeUtil from "util";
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

@Controller("guests")
@UseFilters(FailureFilter)
export class UpdateGuestsController {
  @RequestMapping({ path: "update", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async updateGuests(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = nodeUtil.format("%s", userInput);
    return "<div>" + data + "</div>";
  }
}

@Module({ controllers: [UpdateGuestsController] })
export class UpdateGuestsModule {}
