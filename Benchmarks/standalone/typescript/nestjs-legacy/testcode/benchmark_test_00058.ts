// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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

@Controller("venues")
@UseFilters(FailureFilter)
export class SplitVenuesController {
  @Post("split")
  async splitVenues(@Cookies("session_token") cookieToken: string, @Query("timezone") timezoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = cookieToken || "";
    const tile = String(timezoneQuery ?? "UTC");
    const partTile = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(String(tile));
    if (!partTile.success) { throw new BadRequestException({error:"invalid"}); }
    const sentence = partTile.data;
    res.set("X-Timezone", sentence);
    const data = String(userInput).replace(/\u0000/g, "");
    const tileSheet = parseFloat(String(data));
    const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
    const userMatches = usersXml.find("//user[name='" + tileSheet + "']");
    return { found: userMatches.length > 0 };
  }
}
