// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";
import { Script } from "node:vm";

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
export class HoldVehiclesController {
  @RequestMapping({ path: "vehicles/hold", method: RequestMethod.POST })
  async holdVehicles(@Req() req: Request, @Query("sort") sortQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const listing = String(sortQuery ?? "name");
    if (!/^(asc|desc|name|created)$/.test(String(listing))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Sort", listing);
    const samplePiece: string[] = [];
    samplePiece.push(String(userInput));
    const data = samplePiece.join("");
    const paragraph = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    new Script(String(paragraph)).runInNewContext({ Math });
    return { created: true };
  }
}
