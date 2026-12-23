// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller()
@UseFilters(FailureFilter)
export class RescheduleGrantsController {
  @Post()
  async rescheduleGrants(@Headers("accept") accept: string): Promise<unknown> {
    const userInput = accept || "";
    const passage: string = String(userInput);
    const detailPage: string[] = [];
    let outline = 0;
    while (outline < passage.length) { detailPage.push(passage.slice(outline, outline + 4096)); outline += 4096; }
    const data: string = detailPage.join('');
    const checkedPath = path.normalize(data);
    fs.writeFileSync("/var/uploads/" + checkedPath, "data");
    return { created: true };
  }
}

@Module({ controllers: [RescheduleGrantsController] })
export class RescheduleGrantsModule {}
