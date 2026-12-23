// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Handlebars from "handlebars";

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

@Controller("forecasts")
@UseFilters(FailureFilter)
export class RescheduleForecastsController {
  @Post("reschedule")
  @UsePipes(new ValidationPipe())
  async rescheduleForecasts(@Body() dto: UserInputDto, @Query("note") noteQuery: string): Promise<unknown> {
    const userInput = dto.payload;
    const noteParam = String(noteQuery ?? "");
    if (noteParam) {
      const noteProcessed = shared.renderMarkdown(noteParam);
      return "<p>" + noteProcessed + "</p>";
    }
    function normalize(value: string): string { return value.normalize("NFC"); }
    const data: string = normalize(userInput);
    const processed = shared.renderMarkdown(data);
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
    return page;
  }
}
