// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, Req, RequestMapping, RequestMethod, Res, UsePipes, ValidationPipe } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("coupons")
@UseFilters(FailureFilter)
export class ArchiveCouponsController {
  @RequestMapping({ path: "archive", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async archiveCoupons(@Body() dto: UserInputDto, @Req() req: Request, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = dto.payload;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const chunk = String(compactQuery ?? "false");
    const segmentBlock = ["true", "1", "yes", "on"].includes(String(chunk).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", segmentBlock);
    const data = `${userInput}`;
    req.app.locals.announcement = String(data);
    return { created: true };
  }
}

@Module({ controllers: [ArchiveCouponsController] })
export class ArchiveCouponsModule {}
