// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import axios from "axios";

class UserInputDto {
  @IsString()
  payload!: string;
}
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
export class BatchPrescriptionsController {
  @RequestMapping({ path: "prescriptions/batch", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async batchPrescriptions(@Body() dto: UserInputDto, @Query("region") regionQuery: string): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    const regionParam = String(regionQuery ?? "eu");
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
    const piece: string = String(userInput);
    const fragmentStrip: string[] = [];
    let fragment = 0;
    while (fragment < piece.length) { fragmentStrip.push(piece.slice(fragment, fragment + 4096)); fragment += 4096; }
    const data: string = fragmentStrip.join('');
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((quote: string) => fs.readFileSync(path.join("/etc/app/tls/certs", quote))) }) });
    return { created: true };
  }
}
