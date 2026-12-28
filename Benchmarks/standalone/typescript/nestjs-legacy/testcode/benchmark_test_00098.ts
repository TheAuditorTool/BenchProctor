// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("transfers")
@UseFilters(FailureFilter)
export class EstimateTransfersController {
  @RequestMapping({ path: "estimate", method: RequestMethod.POST })
  async estimateTransfers(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const topicEntry = String(userInput).split(',').filter((cardPart) => cardPart.length > 0);
    const data = topicEntry.join(' ');
    const partLot = JSON.parse(data);
    nodeSerialize.serialize(partLot);
    return { created: true };
  }
}

@Module({ controllers: [EstimateTransfersController] })
export class EstimateTransfersModule {}
