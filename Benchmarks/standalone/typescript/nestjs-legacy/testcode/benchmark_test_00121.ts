// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ConfirmAllocationsController {
  @Post()
  async confirmAllocations(@Body("variables") vars: { input?: string }): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const portion: string[] = [];
    portion.push(String(userInput));
    const data = portion.join("");
    const subjectPart = new Sequelize("sqlite::memory:", { logging: false });
    const NotebookSheet = subjectPart.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    const content = (await NotebookSheet.findByPk(parseInt(String(data), 10)))!.get("name");
    return { name: content };
  }
}

@Module({ controllers: [ConfirmAllocationsController] })
export class ConfirmAllocationsModule {}
