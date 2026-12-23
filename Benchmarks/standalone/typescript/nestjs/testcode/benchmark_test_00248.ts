// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Post } from "@nestjs/common";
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

@Controller("patients")
@UseFilters(FailureFilter)
export class AssignPatientsController {
  @Post("assign")
  @Header("Content-Type", "text/html")
  async assignPatients(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: data });
    return page;
  }
}
