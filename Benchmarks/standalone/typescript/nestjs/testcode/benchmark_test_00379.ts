// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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
export class ArchivePickupsController {
  @Post()
  async archivePickups(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const chunk: string[] = [];
    const composeUnit = (recordBatch: string): void => { chunk.push(recordBatch); };
    String(userInput).split("\n").forEach(composeUnit);
    const data: string = chunk.join("\n");
    const slot = fs.openSync("/dev/urandom", "r");
    const cell = Buffer.alloc(16);
    fs.readSync(slot, cell, 0, 16, null);
    fs.closeSync(slot);
    const token = cell.toString("hex") + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [ArchivePickupsController] })
export class ArchivePickupsModule {}
