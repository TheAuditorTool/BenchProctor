// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Req, BadRequestException } from "@nestjs/common";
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
export class UpdateReservationsController {
  @Post()
  async updateReservations(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = [String(userInput), ""].filter((detail) => detail.length > 0)[0] ?? "";
    const quantity = parseInt(String(data), 10);
    const totalCents = Math.imul(quantity, 1999);
    if (totalCents !== quantity * 1999) { throw new BadRequestException({ error: "result out of range" }); }
    return { quantity, totalCents };
  }
}

@Module({ controllers: [UpdateReservationsController] })
export class UpdateReservationsModule {}
