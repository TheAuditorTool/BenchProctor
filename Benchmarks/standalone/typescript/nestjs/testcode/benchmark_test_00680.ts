// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class PublishRatingsController {
  @RequestMapping({ path: "ratings/publish", method: RequestMethod.POST })
  async publishRatings(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    console.info("user action: " + String(data));
    return { created: true };
  }
}
