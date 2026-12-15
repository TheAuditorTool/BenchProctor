// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Handlebars from "handlebars";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("tours")
@UseFilters(FailureFilter)
export class SettleToursController {
  @RequestMapping({ path: "settle", method: RequestMethod.POST })
  async settleTours(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
    return page;
  }
}

@Module({ controllers: [SettleToursController] })
export class SettleToursModule {}
