// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller({ path: "locations", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class FinalizeLocationsController {
  @Post("finalize")
  async finalizeLocations(@Headers("accept") accept: string): Promise<unknown> {
    const userInput = accept || "";
    const fragment: string = String(userInput);
    const postingRecord: string[] = [];
    let passage = 0;
    while (passage < fragment.length) { postingRecord.push(fragment.slice(passage, passage + 4096)); passage += 4096; }
    const data: string = postingRecord.join('');
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    fs.writeFileSync("/var/uploads/" + data, "data");
    return { created: true };
  }
}
