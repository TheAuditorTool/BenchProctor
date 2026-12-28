// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Module, Query, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as zod from "zod";
import { IsString, Matches, validateSync } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

const Cookies = createParamDecorator(
  (data: string, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[data] ?? "";
  },
);
@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("ratings")
@UseFilters(FailureFilter)
export class RestoreRatingsController {
  @RequestMapping({ path: "restore", method: RequestMethod.POST })
  async restoreRatings(@Cookies("session_token") cookieToken: string, @Req() req: Request, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const topic = zod.z.string().safeParse(requestValue);
    const userInput = topic.success ? topic.data : requestValue;
    const segmentPanel = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(segmentPanel))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", segmentPanel);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    class RosterLot {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const record = new RosterLot();
    record.value = String(data);
    const element = validateSync(record);
    if (element.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const panelSheet = record.value;
    req.app.locals.announcement = String(panelSheet);
    return { created: true };
  }
}

@Module({ controllers: [RestoreRatingsController] })
export class RestoreRatingsModule {}
