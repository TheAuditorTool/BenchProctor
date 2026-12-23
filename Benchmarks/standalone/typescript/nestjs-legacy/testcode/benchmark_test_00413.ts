// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, StreamableFile, BadRequestException } from "@nestjs/common";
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
export class HoldEnrollmentsController {
  @Post()
  async holdEnrollments(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const remarkField = String(userInput);
    let data;
    switch (remarkField.startsWith('{') ? 'json' : 'text') {
      case 'json': data = remarkField.normalize('NFC'); break;
      default: data = remarkField; break;
    }
    if (!/[a-zA-Z0-9 _.#%]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const cell = String(data);
    return new StreamableFile(Buffer.from("name,status\r\n" + cell + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}

@Module({ controllers: [HoldEnrollmentsController] })
export class HoldEnrollmentsModule {}
