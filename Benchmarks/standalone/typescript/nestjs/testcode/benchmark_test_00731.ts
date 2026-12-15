// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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
export class SplitRentalsController {
  @RequestMapping({ path: "rentals/split/:id", method: RequestMethod.POST })
  async splitRentals(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    if (!/^(asc|desc|name|created)$/.test(String(userInput))) { throw new BadRequestException({error:"invalid"}); }
    const processed = userInput;
    childProcess.exec("echo " + processed, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
