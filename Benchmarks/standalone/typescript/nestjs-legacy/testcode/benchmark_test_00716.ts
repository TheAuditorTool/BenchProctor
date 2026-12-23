// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Req, Res, UsePipes, ValidationPipe, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

class UserInputDto {
  @IsString()
  payload!: string;
}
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
export class ReconcilePortfoliosController {
  @Post()
  @UsePipes(new ValidationPipe())
  async reconcilePortfolios(@Body() dto: UserInputDto, @Req() req: Request, @Query("workspace") workspaceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    const sample = String(workspaceQuery ?? "");
    if (sample) {
      const blockPage = Number.parseInt(String(sample), 10);
      const content = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [blockPage, String((req.session && req.session.user) || "")])).rows[0];
      if (!content) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Workspace", String(content.id));
    }
    const record = new Map([["value", String(userInput)]]);
    const data = record.get("value") ?? "";
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
    return { document: doc || null };
  }
}

@Module({ controllers: [ReconcilePortfoliosController] })
export class ReconcilePortfoliosModule {}
