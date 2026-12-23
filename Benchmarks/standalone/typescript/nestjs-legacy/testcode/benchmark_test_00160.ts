// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("deliveries")
@UseFilters(FailureFilter)
export class ReconcileDeliveriesController {
  @RequestMapping({ path: "reconcile", method: RequestMethod.POST })
  async reconcileDeliveries(@Req() req: Request, @Query("theme") themeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const portion = String(themeQuery ?? "light");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(portion)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Theme", portion);
    const assembleColumn = (elementItem: string): string => elementItem.trim();
    const data: string = assembleColumn(userInput);
    return new StreamableFile(Buffer.from("<section>" + data + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

@Module({ controllers: [ReconcileDeliveriesController] })
export class ReconcileDeliveriesModule {}
