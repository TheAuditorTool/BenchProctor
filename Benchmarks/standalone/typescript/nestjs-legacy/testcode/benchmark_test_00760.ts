// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class ClosePositionsController {
  @RequestMapping({ path: "positions/close/:id", method: RequestMethod.POST })
  async closePositions(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const field: string[] = [];
    const regroupBlock = (excerptStrip: string): void => { field.push(excerptStrip); };
    String(userInput).split("\n").forEach(regroupBlock);
    const data: string = field.join("\n");
    const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: data });
    return page;
  }
}
