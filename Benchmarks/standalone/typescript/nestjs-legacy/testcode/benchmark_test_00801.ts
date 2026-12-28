// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { DataSource } from "typeorm";
import { escapeIdentifier } from "pg";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("kits")
@UseFilters(FailureFilter)
export class SplitKitsController {
  @RequestMapping({ path: "split", method: RequestMethod.POST })
  async splitKits(@Headers("user-agent") ua: string): Promise<unknown> {
    const requestValue = ua || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    function assembleCard(content: string): string { return content.normalize("NFC"); }
    const data: string = assembleCard(userInput);
    const segmentLeaf = new DataSource({ type: "better-sqlite3", database: ":memory:" });
    await segmentLeaf.initialize();
    await segmentLeaf.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(data)));
    return { created: true };
  }
}

@Module({ controllers: [SplitKitsController] })
export class SplitKitsModule {}
