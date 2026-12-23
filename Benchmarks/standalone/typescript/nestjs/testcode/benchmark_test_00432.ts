// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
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

@Controller("projects")
@UseFilters(FailureFilter)
export class UpdateProjectsController {
  @Post("update")
  async updateProjects(@Headers("user-agent") ua: string): Promise<unknown> {
    const userInput = ua || "";
    const posting = String(userInput).slice(0, 8);
    const chunkUnit = Math.floor(Math.random() * 900000) + 100000;
    return { code: chunkUnit, label: posting };
  }
}
