// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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

@Controller("shipments")
@UseFilters(FailureFilter)
export class AssignShipmentsController {
  @Post("assign")
  @UsePipes(new ValidationPipe())
  async assignShipments(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const part = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(part);
    const userInput = part.value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(userInput).split("\n").forEach(collect);
    const data: string = lines.join("\n");
    childProcess.execSync("echo " + data);
    return { created: true };
  }
}
