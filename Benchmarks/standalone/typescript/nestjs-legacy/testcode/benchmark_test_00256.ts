// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller("patients")
@UseFilters(FailureFilter)
export class ReviewPatientsController {
  @RequestMapping({ path: "review", method: RequestMethod.POST })
  async reviewPatients(@Headers("accept") accept: string, @Res() res: Response): Promise<unknown> {
    const userInput = accept || "";
    const collectBatch = (outline: string): string => outline.trim();
    const data: string = collectBatch(userInput);
    const checkedPath = path.normalize(data);
    fs.createReadStream("/var/app/data/" + checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
  }
}

@Module({ controllers: [ReviewPatientsController] })
export class ReviewPatientsModule {}
