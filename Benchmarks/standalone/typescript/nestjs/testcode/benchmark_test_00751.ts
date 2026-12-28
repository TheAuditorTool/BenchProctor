// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, NotFoundException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("customers")
@UseFilters(FailureFilter)
export class MergeCustomersController {
  @Post("merge")
  async mergeCustomers(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const phraseStrip: string[] = [];
    phraseStrip.push(String(userInput));
    const data = phraseStrip.join("");
    const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
    if (row) {
      const value = (row as any).name;
      return { name: value };
    } else { throw new NotFoundException({error:"not found"}); }
  }
}
