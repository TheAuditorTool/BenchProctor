// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Post, BadRequestException } from "@nestjs/common";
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
export class SuspendAddressesController {
  @Post(":id")
  async suspendAddresses(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const column = String(userInput);
    const cellLine = Object.freeze({ payload: column, size: Buffer.byteLength(column) });
    if (cellLine.size > 1048576) { throw new RangeError("payload too large"); }
    const data = cellLine.payload;
    if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    process.stderr.write("user action: " + String(data) + "\n");
    return { created: true };
  }
}

@Module({ controllers: [SuspendAddressesController] })
export class SuspendAddressesModule {}
