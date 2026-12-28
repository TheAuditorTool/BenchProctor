// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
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
export class FinalizeBranchesController {
  @Post()
  async finalizeBranches(@Query("id") id: string, @Req() req: Request, @Query("ratio") ratioQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = id || "";
    const chunk = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(chunk);
    const userInput = chunk.value;
    const slotPanel = String(ratioQuery ?? "0.5");
    const outline = parseFloat(String(slotPanel));
    res.set("X-Ratio", String(outline));
    const entry = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = entry.value;
    Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}

@Module({ controllers: [FinalizeBranchesController] })
export class FinalizeBranchesModule {}
