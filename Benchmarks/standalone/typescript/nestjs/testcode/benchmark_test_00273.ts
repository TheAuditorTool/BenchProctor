// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, UsePipes, ValidationPipe, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class PriceDeliveriesController {
  @RequestMapping({ path: "deliveries/price", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async priceDeliveries(@Body() dto: UserInputDto, @Query("view") viewQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = dto.payload;
    const paragraph = String(viewQuery ?? "list");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(paragraph)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-View", paragraph);
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
    return page;
  }
}
