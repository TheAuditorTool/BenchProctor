// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, UsePipes, ValidationPipe, NotFoundException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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

@Controller("locations")
@UseFilters(FailureFilter)
export class SummarizeLocationsController {
  @RequestMapping({ path: "summarize", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async summarizeLocations(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
    const part = planQuotas.get(String(userInput));
    if (part) {
      const { quota } = part;
      return { quota };
    } else { throw new NotFoundException({ error: "unknown plan" }); }
    return { created: true };
  }
}

@Module({ controllers: [SummarizeLocationsController] })
export class SummarizeLocationsModule {}
