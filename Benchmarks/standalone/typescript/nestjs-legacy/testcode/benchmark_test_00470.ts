// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("promotions")
@UseFilters(FailureFilter)
export class PinPromotionsController {
  @RequestMapping({ path: "pin", method: RequestMethod.POST })
  async pinPromotions(@Headers("referer") referer: string, @Req() req: Request, @Query("zoom") zoomQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = referer || "";
    const heading = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(heading);
    const userInput = heading.value;
    const tileLeaf = String(zoomQuery ?? "1");
    const piece = parseFloat(String(tileLeaf));
    res.set("X-Zoom", String(piece));
    function normalize(value: string): string { return value.normalize("NFC"); }
    const data: string = normalize(userInput);
    const row = parseFloat(String(data));
    req.app.locals.announcement = String(row);
    return { created: true };
  }
}

@Module({ controllers: [PinPromotionsController] })
export class PinPromotionsModule {}
