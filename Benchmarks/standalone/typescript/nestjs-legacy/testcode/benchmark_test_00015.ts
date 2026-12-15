// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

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
export class ReassignBatchesController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async reassignBatches(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const userInput = file?.buffer?.toString("utf8") || "";
    const _prisma = new PrismaClient();
    const name = (await _prisma.user.findUnique({ where: { id: parseInt(String(userInput), 10) } }))!.name;
    return { name };
  }
}

@Module({ controllers: [ReassignBatchesController] })
export class ReassignBatchesModule {}
