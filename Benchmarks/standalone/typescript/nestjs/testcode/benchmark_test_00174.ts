// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller("categories")
@UseFilters(FailureFilter)
export class DuplicateCategoriesController {
  @RequestMapping({ path: "duplicate", method: RequestMethod.POST })
  async duplicateCategories(@Query("id") id: string, @Query("archived") archivedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = id || "";
    const sentence = String(archivedQuery ?? "false");
    const slotLeaf = ["true", "1", "yes", "on"].includes(String(sentence).toLowerCase()) ? "true" : "false";
    res.set("X-Archived", slotLeaf);
    const fragmentLot = ["true", "1", "yes", "on"].includes(String(userInput).toLowerCase()) ? "true" : "false";
    eval(fragmentLot);
    return { created: true };
  }
}

@Module({ controllers: [DuplicateCategoriesController] })
export class DuplicateCategoriesModule {}
