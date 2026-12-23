// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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

@Controller("lots")
@UseFilters(FailureFilter)
export class SubmitLotsController {
  @RequestMapping({ path: "submit", method: RequestMethod.POST })
  async submitLots(@Headers("authorization") basicAuth: string): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const remark: string[] = [];
    for (const chunkBatch of String(userInput).split(',')) { if (chunkBatch !== '') { remark.push(chunkBatch); } }
    const data: string = remark.join(',');
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
    return page;
  }
}

@Module({ controllers: [SubmitLotsController] })
export class SubmitLotsModule {}
