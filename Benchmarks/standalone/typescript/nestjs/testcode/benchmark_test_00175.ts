// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
import { Response } from "express";
import * as nodeSerialize from "node-serialize";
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

@Controller("bids")
@UseFilters(FailureFilter)
export class ApproveBidsController {
  @Post("approve")
  async approveBids(@Headers("x-forwarded-for") xff: string): Promise<unknown> {
    const requestValue = xff || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const passage: string[] = [];
    const composeStrip = (fragmentColumn: string): void => { passage.push(fragmentColumn); };
    String(userInput).split("\n").forEach(composeStrip);
    const data: string = passage.join("\n");
    nodeSerialize.unserialize(data);
    return { created: true };
  }
}
