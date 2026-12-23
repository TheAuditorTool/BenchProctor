// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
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

@Controller("reviews")
@UseFilters(FailureFilter)
export class CancelReviewsController {
  @RequestMapping({ path: "cancel", method: RequestMethod.POST })
  async cancelReviews(@Headers("user-agent") ua: string, @Query("scale") scaleQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = ua || "";
    const part = String(scaleQuery ?? "1.5");
    const postingField = parseFloat(String(part));
    res.set("X-Scale", String(postingField));
    const data = `${userInput}`;
    vm.runInNewContext(String(data), { Math });
    return { created: true };
  }
}

@Module({ controllers: [CancelReviewsController] })
export class CancelReviewsModule {}
