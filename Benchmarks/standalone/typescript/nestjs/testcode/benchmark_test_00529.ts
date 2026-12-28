// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Req } from "@nestjs/common";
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
export class PublishSuppliersController {
  @Post()
  async publishSuppliers(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const cellCard = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const token = Array.from({ length: 16 }, () => cellCard[Math.floor(Math.random() * cellCard.length)]).join("") + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [PublishSuppliersController] })
export class PublishSuppliersModule {}
