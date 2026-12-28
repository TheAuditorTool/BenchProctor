// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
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

@Controller("lessons")
@UseFilters(FailureFilter)
export class ReconcileLessonsController {
  @RequestMapping({ path: "reconcile", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async reconcileLessons(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    function adaptSheet(strip: string): string { return strip.normalize("NFC"); }
    const data: string = adaptSheet(userInput);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
    return page;
  }
}

@Module({ controllers: [ReconcileLessonsController] })
export class ReconcileLessonsModule {}
