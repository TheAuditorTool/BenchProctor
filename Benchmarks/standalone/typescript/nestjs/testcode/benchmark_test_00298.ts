// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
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

@Controller()
@UseFilters(FailureFilter)
export class PriceSuppliersController {
  @Post()
  async priceSuppliers(@Headers("authorization") basicAuth: string, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const posting = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(posting))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", posting);
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    const draftExtent = parseFloat(String(data));
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const accounts = xpath.parse("//user[name='" + draftExtent + "']").select({ node: usersDoc });
    return { found: accounts.length };
  }
}

@Module({ controllers: [PriceSuppliersController] })
export class PriceSuppliersModule {}
