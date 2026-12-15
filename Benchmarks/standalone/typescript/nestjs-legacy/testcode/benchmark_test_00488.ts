// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller("quotes")
@UseFilters(FailureFilter)
export class RescheduleQuotesController {
  @RequestMapping({ path: "reschedule", method: RequestMethod.POST })
  async rescheduleQuotes(@Headers("origin") origin: string, @Req() req: Request, @Query("page") pageQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const pageParam = String(pageQuery ?? "1");
    class PageRules {
      @IsString()
      @Matches(/^[0-9]{1,4}$/)
      value!: string;
    }
    const _pageRules = new PageRules();
    _pageRules.value = pageParam;
    const _pageViolations = validateSync(_pageRules);
    if (_pageViolations.length > 0) { throw new BadRequestException({ error: "invalid page" }); }
    const pageNumber = _pageRules.value;
    res.set("X-Page", pageNumber);
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    req.session.data = String(data);
    return { created: true };
  }
}

@Module({ controllers: [RescheduleQuotesController] })
export class RescheduleQuotesModule {}
