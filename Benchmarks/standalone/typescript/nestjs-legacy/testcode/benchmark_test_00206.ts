// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

const Cookies = createParamDecorator(
  (data: string, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[data] ?? "";
  },
);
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
export class SummarizeContactsController {
  @RequestMapping({ path: "contacts/summarize", method: RequestMethod.POST })
  async summarizeContacts(@Cookies("session_token") cookieToken: string, @Query("zoom") zoomQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const userInput = joi.string().validate(requestValue).value;
    const notice = String(zoomQuery ?? "1");
    const tileLeaf = parseFloat(String(notice));
    res.set("X-Zoom", String(tileLeaf));
    const remark = String(userInput).split(',').filter((passage) => passage.length > 0);
    const data = remark.join(' ');
    childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
    return { created: true };
  }
}
