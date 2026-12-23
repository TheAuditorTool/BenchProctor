// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, UsePipes, ValidationPipe, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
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

@Controller("articles")
@UseFilters(FailureFilter)
export class TallyArticlesController {
  @RequestMapping({ path: "tally", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async tallyArticles(@Body() dto: UserInputDto): Promise<unknown> {
    const userInput = dto.payload;
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const quantities = String(data).split(",").map(Number);
    const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
    if (total !== quantities.reduce((sum, quantity) => sum + quantity, 0)) { throw new BadRequestException({ error: "result out of range" }); }
    return { total };
  }
}

@Module({ controllers: [TallyArticlesController] })
export class TallyArticlesModule {}
