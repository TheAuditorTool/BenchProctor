// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Res } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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
export class HoldWorkordersController {
  @Post()
  async holdWorkorders(@Headers("origin") origin: string, @Res() res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const data: string = normalize(userInput);
    fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
  }
}

@Module({ controllers: [HoldWorkordersController] })
export class HoldWorkordersModule {}
