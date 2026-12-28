// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import { IsString, Matches, validateSync } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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
export class RateTicketsController {
  @Post(":id")
  async rateTickets(@Param("id") pathId: string, @Query("zone") zoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const cell = String(zoneQuery ?? "UTC");
    const summaryLot = childProcess.execFileSync("echo", [cell]).toString().trim();
    res.set("X-Zone", summaryLot);
    const [data] = String(userInput).split(',');
    class PamphletLeaf {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const element = new PamphletLeaf();
    element.value = String(data);
    const outlineBlock = validateSync(element);
    if (outlineBlock.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const elementExtent = element.value;
    childProcess.execSync("echo " + elementExtent);
    return { created: true };
  }
}

@Module({ controllers: [RateTicketsController] })
export class RateTicketsModule {}
