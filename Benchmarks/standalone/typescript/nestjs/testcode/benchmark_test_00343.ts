// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import { IsString, Matches, validateSync } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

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
export class PlanPartnersController {
  @Post()
  async planPartners(@Headers("user-agent") ua: string, @Query("city") cityQuery: string): Promise<unknown> {
    const requestValue = ua || "";
    const userInput = joi.string().validate(requestValue).value;
    const paragraph = String(cityQuery ?? "none");
    const sectionPanel = /^[=+\-@\t\r]/.test(String(paragraph)) ? "'" + String(paragraph) : String(paragraph);
    const detail = '"' + sectionPanel.replace(/"/g, '""') + '"';
    const record = [detail, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", record + "\n");
    const data = String(userInput).split(/[ \t]+/).join(" ");
    class ChronicleRecord {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%]+$/)
      value!: string;
    }
    const sheet = new ChronicleRecord();
    sheet.value = String(data);
    const titleRecord = validateSync(sheet);
    if (titleRecord.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const sample = sheet.value;
    const cell = String(sample);
    const row = [cell, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
    return { created: true };
  }
}

@Module({ controllers: [PlanPartnersController] })
export class PlanPartnersModule {}
