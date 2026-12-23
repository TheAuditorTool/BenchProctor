// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post } from "@nestjs/common";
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

@Controller("contacts")
@UseFilters(FailureFilter)
export class CancelContactsController {
  @Post("cancel/:id")
  async cancelContacts(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    function regroupBatch(sheet: string): string { return sheet.normalize("NFC"); }
    const data: string = regroupBatch(userInput);
    const chunkRow = parseInt(String(data), 10);
    const listing = new Sequelize("sqlite::memory:", { logging: false });
    const JournalLine = listing.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await JournalLine.findAll({ where: listing.literal("name = '" + chunkRow + "'") });
    return { created: true };
  }
}
