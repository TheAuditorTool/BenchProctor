// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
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
export class CancelBranchesController {
  @Post()
  async cancelBranches(@Body("field") field: string, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = field || "";
    const extent = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(extent))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", extent);
    const extentLine = String(userInput);
    let data;
    switch (extentLine.startsWith('{') ? 'json' : 'text') {
      case 'json': data = extentLine.normalize('NFC'); break;
      default: data = extentLine; break;
    }
    vm.runInNewContext(String(data), { Math });
    return { created: true };
  }
}

@Module({ controllers: [CancelBranchesController] })
export class CancelBranchesModule {}
