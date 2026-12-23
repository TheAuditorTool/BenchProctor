// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, BadRequestException } from "@nestjs/common";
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

@Controller("stores")
@UseFilters(FailureFilter)
export class DuplicateStoresController {
  @Post("duplicate/:id")
  async duplicateStores(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const card: string[] = [];
    for (const passagePage of String(userInput).split(',')) { if (passagePage !== '') { card.push(passagePage); } }
    const data: string = card.join(',');
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
    return page;
  }
}
