// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Req, Res, UsePipes, ValidationPipe, ForbiddenException } from "@nestjs/common";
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

@Controller("rentals")
@UseFilters(FailureFilter)
export class UpdateRentalsController {
  @Post("update")
  @UsePipes(new ValidationPipe())
  async updateRentals(@Body() dto: UserInputDto, @Req() req: Request, @Query("workspace") workspaceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    const snapshot = String(workspaceQuery ?? "");
    if (snapshot) {
      const columnUnit = Number.parseInt(String(snapshot), 10);
      const sentence = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [columnUnit, String((req.session && req.session.user) || "")])).rows[0];
      if (!sentence) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Workspace", String(sentence.id));
    }
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (taskCause) { data = userInput; }
    if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    const recordId = Number.parseInt(String(data), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}
