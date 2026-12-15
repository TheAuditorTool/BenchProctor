// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("vehicles")
@UseFilters(FailureFilter)
export class DuplicateVehiclesController {
  @RequestMapping({ path: "duplicate/:id", method: RequestMethod.POST })
  async duplicateVehicles(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    if (!/^[a-zA-Z0-9_.%]+$/.test(userInput)) { throw new BadRequestException({error:"invalid"}); }
    const processed = userInput;
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + processed], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}

@Module({ controllers: [DuplicateVehiclesController] })
export class DuplicateVehiclesModule {}
