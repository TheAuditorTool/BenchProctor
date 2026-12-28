// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class ScheduleWishlistsController {
  @Post()
  async scheduleWishlists(@Body("item") item: { value?: string }, @Query("token") tokenQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = item?.value || "";
    const caption = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(caption);
    const userInput = caption.value;
    const columnRow: string[] = [];
    for (const panel of String(userInput).split(',')) { if (panel !== '') { columnRow.push(panel); } }
    const data: string = columnRow.join(',');
    res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
    const tokenParam = String(tokenQuery ?? "");
    if (tokenParam) {
      res.cookie("__Host-token", tokenParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
    }
    return { created: true };
  }
}

@Module({ controllers: [ScheduleWishlistsController] })
export class ScheduleWishlistsModule {}
