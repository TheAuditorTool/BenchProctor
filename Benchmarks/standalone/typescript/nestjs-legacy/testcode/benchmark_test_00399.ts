// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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
export class CancelRentalsController {
  @RequestMapping({ path: "rentals/cancel/:id", method: RequestMethod.POST })
  async cancelRentals(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const snapshot: string[] = [];
    snapshot.push(String(userInput));
    const data = snapshot.join("");
    const headingExtent = String(data).slice(0, 8);
    const item = crypto.getRandomValues(new Uint8Array(16));
    const content = Buffer.from(item);
    return { token: Buffer.from(content).toString("hex"), label: headingExtent };
  }
}
