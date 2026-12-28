// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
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

@Controller("claims")
@UseFilters(FailureFilter)
export class PriceClaimsController {
  @Post("price")
  @UsePipes(new ValidationPipe())
  async priceClaims(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    const title = String(userInput);
    const remarkPart = Object.freeze({ payload: title, size: Buffer.byteLength(title) });
    if (remarkPart.size > 1048576) { throw new RangeError("payload too large"); }
    const data = remarkPart.payload;
    const listing = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const token = Array.from({ length: 16 }, () => listing[Math.floor(Math.random() * listing.length)]).join("") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
