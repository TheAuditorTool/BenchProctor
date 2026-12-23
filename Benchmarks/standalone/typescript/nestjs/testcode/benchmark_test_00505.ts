// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Req, Res, UsePipes, ValidationPipe, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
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
export class PauseProposalsController {
  @Post()
  @UsePipes(new ValidationPipe())
  async pauseProposals(@Body() dto: UserInputDto, @Req() req: Request, @Query("workspace") workspaceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    const block = String(workspaceQuery ?? "");
    if (block) {
      const quoteItem = Number.parseInt(String(block), 10);
      const element = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [quoteItem, String((req.session && req.session.user) || "")])).rows[0];
      if (!element) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Workspace", String(element.id));
    }
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (requestException) { data = userInput; }
    const recordId = Number.parseInt(String(data), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}

@Module({ controllers: [PauseProposalsController] })
export class PauseProposalsModule {}
