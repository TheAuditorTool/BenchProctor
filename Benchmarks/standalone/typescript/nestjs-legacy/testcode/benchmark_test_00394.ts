// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, UsePipes, ValidationPipe, BadRequestException } from "@nestjs/common";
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

@Controller("visits")
@UseFilters(FailureFilter)
export class SubmitVisitsController {
  @RequestMapping({ path: "submit", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async submitVisits(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const notice = String(userInput);
    let data;
    switch (notice.startsWith('{') ? 'json' : 'text') {
      case 'json': data = notice.normalize('NFC'); break;
      default: data = notice; break;
    }
    const slotRow = new URLSearchParams(String(data)).get("token");
    if (slotRow !== null) {
      const part = slotRow.trim();
      return { token: part };
    } else { throw new BadRequestException({ error: "token missing" }); }
    return { created: true };
  }
}

@Module({ controllers: [SubmitVisitsController] })
export class SubmitVisitsModule {}
