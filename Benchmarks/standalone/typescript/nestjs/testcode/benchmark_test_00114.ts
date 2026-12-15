// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class ArchiveTeamsController {
  @RequestMapping({ path: "teams/archive", method: RequestMethod.POST })
  async archiveTeams(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const chunks: string[] = [];
    chunks.push(String(userInput));
    const data = chunks.join("");
    const recordCount = parseInt(String(data), 10);
    if (!(recordCount * 64 >= 0 && recordCount * 64 <= 4294967295)) { throw new BadRequestException({ error: "result out of range" }); }
    const table = new ArrayBuffer(recordCount * 64);
    return { allocated: table.byteLength };
  }
}
