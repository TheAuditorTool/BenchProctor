// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller()
@UseFilters(FailureFilter)
export class MergeCartsController {
  @RequestMapping({ path: "carts/merge", method: RequestMethod.POST })
  async mergeCarts(@Headers("user-agent") ua: string, @Req() req: Request): Promise<unknown> {
    const userInput = ua || "";
    const quotePanel: string[] = [];
    const regroupLine = (excerpt: string): void => { quotePanel.push(excerpt); };
    String(userInput).split("\n").forEach(regroupLine);
    const data: string = quotePanel.join("\n");
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
    return { document: doc || null };
  }
}
