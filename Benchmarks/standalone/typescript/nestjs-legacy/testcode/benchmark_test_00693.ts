// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("rewards")
@UseFilters(FailureFilter)
export class BatchRewardsController {
  @RequestMapping({ path: "batch", method: RequestMethod.POST })
  async batchRewards(@Headers("user-agent") ua: string): Promise<unknown> {
    const userInput = ua || "";
    const detail = Math.max(0, Math.min(parseInt(String(userInput), 10) || 0, 1048576));
    const quantity = detail;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { throw new BadRequestException({ error: "quantity out of range" }); }
    const record = Buffer.alloc(8);
    record.writeInt32BE(quantity * 1999, 4);
    return { record: record.toString("hex") };
  }
}

@Module({ controllers: [BatchRewardsController] })
export class BatchRewardsModule {}
