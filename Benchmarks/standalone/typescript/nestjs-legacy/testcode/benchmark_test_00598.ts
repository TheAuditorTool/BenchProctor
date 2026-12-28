// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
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

@Controller("programs")
@UseFilters(FailureFilter)
export class ShowProgramsController {
  @Post("show")
  async showPrograms(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const text = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = text.value;
    let chunkPiece = (Date.now() % 2147483646) + 1;
    const regroupStack = () => { chunkPiece = (chunkPiece * 48271) % 2147483647; return chunkPiece; };
    const token = regroupStack().toString(36) + regroupStack().toString(36) + "-" + String(data).slice(0, 8);
    return { token };
  }
}
