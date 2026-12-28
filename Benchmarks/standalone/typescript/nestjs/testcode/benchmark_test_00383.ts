// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class PriceDeliveriesController {
  @Post()
  async priceDeliveries(@Body("variables") vars: { input?: string }, @Query("format") formatQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const sample = String(formatQuery ?? "short");
    class LogbookBlock {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.%\-]+$/)
      value!: string;
    }
    const paragraphEntry = new LogbookBlock();
    paragraphEntry.value = String(sample);
    const listing = validateSync(paragraphEntry);
    if (listing.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const topicLeaf = paragraphEntry.value;
    res.set("X-Format", topicLeaf);
    const quoteLeaf: string[] = [];
    for (const tileColumn of String(userInput).split(',')) { if (tileColumn !== '') { quoteLeaf.push(tileColumn); } }
    const data: string = quoteLeaf.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    process.stderr.write("user action: " + String(data) + "\n");
    return { created: true };
  }
}

@Module({ controllers: [PriceDeliveriesController] })
export class PriceDeliveriesModule {}
