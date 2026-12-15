// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller("loans")
@UseFilters(FailureFilter)
export class PublishLoansController {
  @RequestMapping({ path: "publish", method: RequestMethod.POST })
  async publishLoans(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const chunks: string[] = [];
    chunks.push(String(userInput));
    const data = chunks.join("");
    const fingerprint = crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(String(data)).digest("hex");
    return { fingerprint };
  }
}

@Module({ controllers: [PublishLoansController] })
export class PublishLoansModule {}
