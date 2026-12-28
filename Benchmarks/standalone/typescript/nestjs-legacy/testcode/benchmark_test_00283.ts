// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as nunjucks from "nunjucks";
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

@Controller("venues")
@UseFilters(FailureFilter)
export class PrioritizeVenuesController {
  @RequestMapping({ path: "prioritize", method: RequestMethod.POST })
  async prioritizeVenues(@Headers("accept") accept: string): Promise<unknown> {
    const userInput = accept || "";
    const presentLeaf = (section: string): string => section.trim();
    const data: string = presentLeaf(userInput);
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: String(data) });
    return page;
  }
}

@Module({ controllers: [PrioritizeVenuesController] })
export class PrioritizeVenuesModule {}
