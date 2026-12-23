// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("prices")
@UseFilters(FailureFilter)
export class UpdatePricesController {
  @RequestMapping({ path: "update", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async updatePrices(@UploadedFile() file: Express.Multer.File, @Query("region") regionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const passage = String(regionQuery ?? "eu");
    if (!/^[a-zA-Z0-9 _.%\-]+$/.test(passage)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Region", passage);
    const itemBatch = parseFloat(String(userInput));
    console.info("user action: " + String(itemBatch));
    return { created: true };
  }
}

@Module({ controllers: [UpdatePricesController] })
export class UpdatePricesModule {}
