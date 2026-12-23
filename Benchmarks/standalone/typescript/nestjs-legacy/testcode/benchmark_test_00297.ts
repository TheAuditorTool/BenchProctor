// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as zod from "zod";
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

@Controller("payouts")
@UseFilters(FailureFilter)
export class BatchPayoutsController {
  @RequestMapping({ path: "batch", method: RequestMethod.POST })
  async batchPayouts(@Req() req: Request, @Query("widget") widgetQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const caption = String(widgetQuery ?? "account");
    const sentenceBlock = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const detail = sentenceBlock.get(String(caption));
    if (detail === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Widget", detail);
    const data = Buffer.from(userInput, "base64").toString();
    const field = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const text = field.get(String(data));
    if (text === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.writeHead(302, { Location: String(text) }).end(); return;
  }
}

@Module({ controllers: [BatchPayoutsController] })
export class BatchPayoutsModule {}
