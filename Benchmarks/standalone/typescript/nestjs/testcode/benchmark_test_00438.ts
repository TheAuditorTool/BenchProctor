// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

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
export class DetailDeliveriesController {
  @Post()
  @UsePipes(new ValidationPipe())
  async detailDeliveries(@Body() dto: UserInputDto): Promise<unknown> {
    const userInput = dto.payload;
    function composeGroup(sentence: string): string { return sentence.normalize("NFC"); }
    const data: string = composeGroup(userInput);
    const partLine = drizzle({ client: new Database(":memory:") });
    await partLine.run(sql.raw("SELECT * FROM users WHERE id = '" + data + "'"));
    return { created: true };
  }
}

@Module({ controllers: [DetailDeliveriesController] })
export class DetailDeliveriesModule {}
