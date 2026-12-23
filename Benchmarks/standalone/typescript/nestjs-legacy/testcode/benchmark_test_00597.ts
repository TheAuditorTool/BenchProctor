// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as https from "https";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import axios from "axios";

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
export class DuplicateAddressesController {
  @Post("duplicate/:id")
  async duplicateAddresses(@Param("id") pathId: string, @Query("channel") channelQuery: string): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const text = String(channelQuery ?? "web");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(text)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
    const data = nodeUtil.format("%s", userInput);
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
    return { created: true };
  }
}
