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

@Controller("positions")
@UseFilters(FailureFilter)
export class PricePositionsController {
  @RequestMapping({ path: "price", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async pricePositions(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    const data = `${userInput}`;
    const label = String(data).slice(0, 8);
    const tokenArray = crypto.getRandomValues(new Uint8Array(16));
    const tokenBytes = Buffer.from(tokenArray);
    return { token: Buffer.from(tokenBytes).toString("hex"), label };
  }
}

@Module({ controllers: [PricePositionsController] })
export class PricePositionsModule {}
