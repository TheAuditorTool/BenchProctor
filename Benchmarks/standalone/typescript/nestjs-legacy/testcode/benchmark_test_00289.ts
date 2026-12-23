// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as http from "http";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller("trainings")
@UseFilters(FailureFilter)
export class NotifyTrainingsController {
  @RequestMapping({ path: "notify", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async notifyTrainings(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const text: string[] = [];
    text.push(String(userInput));
    const data = text.join("");
    const postingRecord = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
    http.get(postingRecord);
    return { created: true };
  }
}

@Module({ controllers: [NotifyTrainingsController] })
export class NotifyTrainingsModule {}
