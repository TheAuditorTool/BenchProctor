// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { DataTypes, Sequelize } from "sequelize";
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

@Controller("teams")
@UseFilters(FailureFilter)
export class EstimateTeamsController {
  @RequestMapping({ path: "estimate", method: RequestMethod.POST })
  async estimateTeams(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const listingPage = new Sequelize("sqlite::memory:", { logging: false });
    const FolioGroup = listingPage.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await FolioGroup.findAll({ where: listingPage.literal("name = :name"), replacements: { name: data } });
    return { created: true };
  }
}

@Module({ controllers: [EstimateTeamsController] })
export class EstimateTeamsModule {}
