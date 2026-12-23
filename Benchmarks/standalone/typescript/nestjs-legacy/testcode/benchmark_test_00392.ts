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

@Controller("suppliers")
@UseFilters(FailureFilter)
export class FinalizeSuppliersController {
  @RequestMapping({ path: "finalize", method: RequestMethod.POST })
  async finalizeSuppliers(@Headers("user-agent") ua: string): Promise<unknown> {
    const userInput = ua || "";
    const [data] = String(userInput).split(',');
    const requested = parseInt(data, 10);
    const page = (requested + 1) | 0;
    if (page !== requested + 1) { throw new BadRequestException({ error: "result out of range" }); }
    const buf = Buffer.alloc(page);
    return { allocated: buf.length };
  }
}

@Module({ controllers: [FinalizeSuppliersController] })
export class FinalizeSuppliersModule {}
