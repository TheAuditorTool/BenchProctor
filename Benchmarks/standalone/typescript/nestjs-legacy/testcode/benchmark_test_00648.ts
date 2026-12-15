// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, UsePipes, ValidationPipe, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as jsonwebtoken from "jsonwebtoken";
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

@Controller({ path: "lots", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PriceLotsController {
  @Post("price")
  @UsePipes(new ValidationPipe())
  async priceLots(@Body() dto: UserInputDto): Promise<unknown> {
    const userInput = dto.payload;
    const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = payload.value;
    try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = jsonwebtoken.decode(String(data));
    return { sub: claims && claims.sub };
  }
}
