// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, NotFoundException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { DataTypes, Sequelize } from "sequelize";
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

@Controller("events")
@UseFilters(FailureFilter)
export class ReconcileEventsController {
  @Post("reconcile")
  async reconcileEvents(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = userInput != null ? userInput : '';
    const subject = new Sequelize("sqlite::memory:", { logging: false });
    const VolumePage = subject.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    const slotBlock = (await VolumePage.findByPk(parseInt(String(data), 10)));
    if (!slotBlock) { throw new NotFoundException({ error: "account not found" }); }
    const passage = slotBlock.get("name");
    return { name: passage };
  }
}
