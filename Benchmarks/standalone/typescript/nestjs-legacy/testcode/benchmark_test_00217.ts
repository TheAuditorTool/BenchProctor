// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Header, Module, RequestMapping, RequestMethod, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import * as nunjucks from "nunjucks";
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

@Controller("tours")
@UseFilters(FailureFilter)
export class PrioritizeToursController {
  @RequestMapping({ path: "prioritize", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  @Header("Content-Type", "text/html")
  async prioritizeTours(@Body() dto: UserInputDto): Promise<unknown> {
    const userInput = dto.payload;
    const parts: string[] = [];
    for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
    const data: string = parts.join(',');
    const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: data });
    return page;
  }
}

@Module({ controllers: [PrioritizeToursController] })
export class PrioritizeToursModule {}
