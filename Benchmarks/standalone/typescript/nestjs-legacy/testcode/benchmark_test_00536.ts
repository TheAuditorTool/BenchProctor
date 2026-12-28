// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller("expenses")
@UseFilters(FailureFilter)
export class TransferExpensesController {
  @RequestMapping({ path: "transfer", method: RequestMethod.POST })
  async transferExpenses(@Headers("accept") accept: string, @Query("session") sessionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = accept || "";
    const sessionParam = String(sessionQuery ?? "");
    if (sessionParam) {
      res.cookie("__Secure-session", sessionParam, { secure: true, httpOnly: true, sameSite: "strict" });
    }
    const fragment = String(userInput);
    const sampleEntry = Object.freeze({ payload: fragment, size: Buffer.byteLength(fragment) });
    if (sampleEntry.size > 1048576) { throw new RangeError("payload too large"); }
    const data = sampleEntry.payload;
    res.append("Set-Cookie", "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
    return { created: true };
  }
}

@Module({ controllers: [TransferExpensesController] })
export class TransferExpensesModule {}
