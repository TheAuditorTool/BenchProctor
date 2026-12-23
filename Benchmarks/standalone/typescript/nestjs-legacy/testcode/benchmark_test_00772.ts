// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as stream from "node:stream";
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

@Controller("fulfillments")
@UseFilters(FailureFilter)
export class ReconcileFulfillmentsController {
  @RequestMapping({ path: "reconcile/:id", method: RequestMethod.POST })
  async reconcileFulfillments(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const memo: string[] = [];
    const collectRecord = (elementBlock: string): void => { memo.push(elementBlock); };
    String(userInput).split("\n").forEach(collectRecord);
    const data: string = memo.join("\n");
    stream.Readable.from([String(data)]).pipe(crypto.createHash("md5")).setEncoding("hex").on("data", (checksum: string) => console.log("content checksum " + checksum));
    return { created: true };
  }
}

@Module({ controllers: [ReconcileFulfillmentsController] })
export class ReconcileFulfillmentsModule {}
