// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("addresses")
@UseFilters(FailureFilter)
export class SplitAddressesController {
  @RequestMapping({ path: "split", method: RequestMethod.POST })
  async splitAddresses(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const listingPage = new Sequelize("sqlite::memory:", { logging: false });
    const FolioPiece = listingPage.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
    await FolioPiece.findAll({ where: listingPage.literal("name = '" + userInput + "'") });
    return { created: true };
  }
}

@Module({ controllers: [SplitAddressesController] })
export class SplitAddressesModule {}
