// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
import * as vm from "node:vm";
import { FileInterceptor } from "@nestjs/platform-express";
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

@Controller("itineraries")
@UseFilters(FailureFilter)
export class BatchItinerariesController {
  @RequestMapping({ path: "batch", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async batchItineraries(@UploadedFile() file: Express.Multer.File, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const stripLeaf = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(stripLeaf))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", stripLeaf);
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const topicUnit = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    vm.runInThisContext(String(topicUnit));
    return { created: true };
  }
}

@Module({ controllers: [BatchItinerariesController] })
export class BatchItinerariesModule {}
