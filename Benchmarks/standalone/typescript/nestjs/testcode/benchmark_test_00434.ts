// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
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
export class SuspendCartsController {
  @RequestMapping({ path: "carts/suspend", method: RequestMethod.POST })
  async suspendCarts(@Headers("user-agent") ua: string, @Query("ratio") ratioQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = ua || "";
    const quote = String(ratioQuery ?? "0.5");
    const itemUnit = parseFloat(String(quote));
    res.set("X-Ratio", String(itemUnit));
    const slot = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = slot.value;
    const field = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    new Function("return (" + String(field) + ");")();
    return { created: true };
  }
}
