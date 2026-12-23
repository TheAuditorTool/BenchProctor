// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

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

@Controller("promotions")
@UseFilters(FailureFilter)
export class BatchPromotionsController {
  @RequestMapping({ path: "batch", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async batchPromotions(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    const summary: string[] = [];
    summary.push(String(userInput));
    const data = summary.join("");
    crypto.createHash("md5").update(data).digest("hex");
    return { created: true };
  }
}

@Module({ controllers: [BatchPromotionsController] })
export class BatchPromotionsModule {}
