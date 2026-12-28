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
export class ActivateCreditsController {
  @RequestMapping({ path: "credits/activate/:id", method: RequestMethod.POST })
  async activateCredits(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const subject: string[] = [];
    const assembleLeaf = (titleBlock: string): void => { subject.push(titleBlock); };
    String(userInput).split("\n").forEach(assembleLeaf);
    const data: string = subject.join("\n");
    const processed = data.replace("<", "&lt;").replace(">", "&gt;");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
    return page;
  }
}
