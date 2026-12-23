// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import { stringifySetCookie } from "cookie";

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

@Controller("channels")
@UseFilters(FailureFilter)
export class ReconcileChannelsController {
  @RequestMapping({ path: "reconcile", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async reconcileChannels(@Body() dto: UserInputDto, @Query("language") languageQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    const languageParam = String(languageQuery ?? "en");
    res.cookie("__Secure-language", languageParam, { secure: true, httpOnly: true, sameSite: "strict" });
    const data = nodeUtil.format("%s", userInput);
    res.append(
      "Set-Cookie",
      stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
    );
    return { created: true };
  }
}

@Module({ controllers: [ReconcileChannelsController] })
export class ReconcileChannelsModule {}
