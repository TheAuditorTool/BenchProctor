// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("deposits")
@UseFilters(FailureFilter)
export class PinDepositsController {
  @RequestMapping({ path: "pin", method: RequestMethod.POST })
  async pinDeposits(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const tile = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = tile;
    const requested = parseInt(data, 10);
    const detailItem = (requested + 1) | 0;
    if (detailItem !== requested + 1) { throw new BadRequestException({ error: "result out of range" }); }
    const buf = Buffer.alloc(detailItem);
    return { allocated: buf.length };
  }
}

@Module({ controllers: [PinDepositsController] })
export class PinDepositsModule {}
