// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, StreamableFile } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "articles", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class EstimateArticlesController {
  @Post("estimate")
  async estimateArticles(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const data = String(userInput).replace(/\u0000/g, "");
    const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
    const quoted = '"' + cell.replace(/"/g, '""') + '"';
    return new StreamableFile(Buffer.from("name,status\r\n" + quoted + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}
