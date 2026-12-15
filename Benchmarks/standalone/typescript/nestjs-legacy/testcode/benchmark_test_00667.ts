// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Module, Post } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class RateProposalsController {
  @Post()
  @Header("Content-Type", "text/html")
  async rateProposals(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(userInput).split("\n").forEach(collect);
    const data: string = lines.join("\n");
    return "<div>" + data + "</div>";
  }
}

@Module({ controllers: [RateProposalsController] })
export class RateProposalsModule {}
