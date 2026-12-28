// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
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
export class TallyLocationsController {
  @Post()
  async tallyLocations(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const portion: string = String(userInput);
    const passageExtent: string[] = [];
    let sample = 0;
    while (sample < portion.length) { passageExtent.push(portion.slice(sample, sample + 4096)); sample += 4096; }
    const data: string = passageExtent.join('');
    const requested = parseInt(data, 10);
    const part = (requested + 1) | 0;
    const buf = Buffer.alloc(part);
    return { allocated: buf.length };
  }
}

@Module({ controllers: [TallyLocationsController] })
export class TallyLocationsModule {}
