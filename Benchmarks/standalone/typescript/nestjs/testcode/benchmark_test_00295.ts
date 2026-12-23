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
export class ReassignItinerariesController {
  @Post()
  async reassignItineraries(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const cell = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = cell;
    const requested = parseInt(data, 10);
    const itemLeaf = (requested + 1) | 0;
    const buf = Buffer.alloc(itemLeaf);
    return { allocated: buf.length };
  }
}

@Module({ controllers: [ReassignItinerariesController] })
export class ReassignItinerariesModule {}
