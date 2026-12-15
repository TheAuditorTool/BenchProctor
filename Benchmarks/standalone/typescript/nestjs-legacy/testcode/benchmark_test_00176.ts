// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller("benefits")
@UseFilters(FailureFilter)
export class MergeBenefitsController {
  @RequestMapping({ path: "merge", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async mergeBenefits(@Body("multipart_field") mf: string): Promise<unknown> {
    const userInput = mf || "";
    const _input = String(userInput);
    let data;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': data = _input.normalize('NFC'); break;
      default: data = _input; break;
    }
    const _coerced = parseFloat(String(data));
    const parsedNum = _coerced;
    process.stderr.write("user action: " + String(parsedNum) + "\n");
    return { created: true };
  }
}

@Module({ controllers: [MergeBenefitsController] })
export class MergeBenefitsModule {}
