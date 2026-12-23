// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, NotFoundException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller("categories")
@UseFilters(FailureFilter)
export class ApproveCategoriesController {
  @Post("approve")
  async approveCategories(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const paragraph: string[] = [];
    const collectBlock = (cardPart: string): void => { paragraph.push(cardPart); };
    String(userInput).split("\n").forEach(collectBlock);
    const data: string = paragraph.join("\n");
    const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
    if (row) {
      const value = (row as any).name;
      return { name: value };
    } else { throw new NotFoundException({error:"not found"}); }
    return { created: true };
  }
}
