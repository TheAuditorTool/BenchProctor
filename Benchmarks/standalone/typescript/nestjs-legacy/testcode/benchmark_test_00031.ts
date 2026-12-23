// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as nodeSerialize from "node-serialize";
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
export class ReconcileReviewsController {
  @Post()
  async reconcileReviews(@Headers("accept") accept: string): Promise<unknown> {
    const userInput = accept || "";
    const posting = String(userInput);
    const captionPage = Object.freeze({ payload: posting, size: Buffer.byteLength(posting) });
    if (captionPage.size > 1048576) { throw new RangeError("payload too large"); }
    const data = captionPage.payload;
    nodeSerialize.unserialize(data);
    return { created: true };
  }
}

@Module({ controllers: [ReconcileReviewsController] })
export class ReconcileReviewsModule {}
