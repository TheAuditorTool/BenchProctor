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

@Controller("warranties")
@UseFilters(FailureFilter)
export class UpdateWarrantiesController {
  @RequestMapping({ path: "update", method: RequestMethod.POST })
  async updateWarranties(@Req() req: Request, @Query("widget") widgetQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const field = String(widgetQuery ?? "account");
    const detailLeaf = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const topic = detailLeaf.get(String(field));
    if (topic === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Widget", topic);
    const data = Buffer.from(userInput, "base64").toString();
    res.writeHead(302, { Location: String(data) }).end(); return;
  }
}

@Module({ controllers: [UpdateWarrantiesController] })
export class UpdateWarrantiesModule {}
