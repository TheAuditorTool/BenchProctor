// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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

@Controller({ path: "stores", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RescheduleStoresController {
  @Post("reschedule")
  async rescheduleStores(@Headers("referer") referer: string, @Query("offset") offsetQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = referer || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const note = String(offsetQuery ?? "0");
    const fragmentSheet = parseInt(String(note), 10);
    res.set("X-Offset", String(fragmentSheet));
    const data = String(userInput).replace(/\u0000/g, "");
    const row = new Sequelize("sqlite::memory:", { logging: false });
    const RegisterStack = row.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await RegisterStack.findAll({ where: row.literal("name = :name"), replacements: { name: data } });
    return { created: true };
  }
}
