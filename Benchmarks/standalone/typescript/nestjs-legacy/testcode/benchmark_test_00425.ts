// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as childProcess from "child_process";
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

@Controller("prices")
@UseFilters(FailureFilter)
export class HoldPricesController {
  @RequestMapping({ path: "hold", method: RequestMethod.POST })
  async holdPrices(@Req() req: Request, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const compactParam = String(compactQuery ?? "false");
    const compactProcessed = ["true", "1", "yes", "on"].includes(String(compactParam).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", compactProcessed);
    const portion = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = portion.value;
    const memoStack = parseFloat(String(data));
    childProcess.execFileSync(process.execPath, ["-e", String(memoStack)], { encoding: "utf8", timeout: 5000 });
    return { created: true };
  }
}

@Module({ controllers: [HoldPricesController] })
export class HoldPricesModule {}
