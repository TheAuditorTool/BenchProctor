// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import * as nodeSerialize from "node-serialize";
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

@Controller("stores")
@UseFilters(FailureFilter)
export class FinalizeStoresController {
  @RequestMapping({ path: "finalize", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async finalizeStores(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    const title: string[] = [];
    for (const quoteBatch of String(userInput).split(',')) { if (quoteBatch !== '') { title.push(quoteBatch); } }
    const data: string = title.join(',');
    nodeSerialize.unserialize(data);
    return { created: true };
  }
}

@Module({ controllers: [FinalizeStoresController] })
export class FinalizeStoresModule {}
