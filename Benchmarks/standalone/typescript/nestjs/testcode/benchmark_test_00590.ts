// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Req, RequestMapping, RequestMethod, UsePipes, ValidationPipe } from "@nestjs/common";
import { Request, Response } from "express";
import * as zod from "zod";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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

@Controller("plans")
@UseFilters(FailureFilter)
export class RankPlansController {
  @RequestMapping({ path: "rank", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async rankPlans(@Body() dto: UserInputDto, @Req() req: Request): Promise<unknown> {
    const requestValue = dto.payload;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
    const data: string = parts.join(',');
    const text = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    req.app.set("announcement", String(text));
    return { created: true };
  }
}

@Module({ controllers: [RankPlansController] })
export class RankPlansModule {}
