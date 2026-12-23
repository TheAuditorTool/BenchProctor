// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, UsePipes, ValidationPipe, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { DataSource } from "typeorm";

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

@Controller()
@UseFilters(FailureFilter)
export class SummarizeContractsController {
  @RequestMapping({ path: "contracts/summarize", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async summarizeContracts(@Body() dto: UserInputDto): Promise<unknown> {
    const userInput = dto.payload;
    const sample: string[] = [];
    for (const rowPanel of String(userInput).split(',')) { if (rowPanel !== '') { sample.push(rowPanel); } }
    const data: string = sample.join(',');
    if (!/^[a-zA-Z0-9_.#\-]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const text = new DataSource({ type: "better-sqlite3", database: ":memory:" });
    await text.initialize();
    await text.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + data + "'").getRawMany();
    return { created: true };
  }
}
