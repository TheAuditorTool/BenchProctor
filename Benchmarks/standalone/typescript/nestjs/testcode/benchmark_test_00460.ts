// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query } from "@nestjs/common";
import { Response } from "express";
import * as https from "https";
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

@Controller()
@UseFilters(FailureFilter)
export class EstimateLessonsController {
  @Post()
  async estimateLessons(@Headers("x-forwarded-for") xff: string, @Query("channel") channelQuery: string): Promise<unknown> {
    const requestValue = xff || "";
    const userInput = joi.string().validate(requestValue).value;
    const channelParam = String(channelQuery ?? "web");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)));
    const phrase = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = phrase.value;
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
    return { created: true };
  }
}

@Module({ controllers: [EstimateLessonsController] })
export class EstimateLessonsModule {}
