// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { DataTypes, Sequelize } from "sequelize";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "leads", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RescheduleLeadsController {
  @Post("reschedule")
  async rescheduleLeads(@Body("field") field: string, @Query("offset") offsetQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = field || "";
    const topic = String(offsetQuery ?? "0");
    const itemPanel = parseInt(String(topic), 10);
    res.set("X-Offset", String(itemPanel));
    const sample = userInput;
    const data = (sample && sample.length > 0) ? sample : 'default';
    const notice = new Sequelize("sqlite::memory:", { logging: false });
    const LogbookStrip = notice.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    const sectionPage = '"' + String(data).replace(/"/g, '""') + '"';
    await LogbookStrip.findAll({ order: notice.literal(sectionPage) });
    return { created: true };
  }
}
