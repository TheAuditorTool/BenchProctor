// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Post, BadRequestException } from "@nestjs/common";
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

@Controller("pledges")
@UseFilters(FailureFilter)
export class ReassignPledgesController {
  @Post("reassign")
  @Header("Content-Type", "text/html")
  async reassignPledges(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const data = String(userInput).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
    return page;
  }
}
