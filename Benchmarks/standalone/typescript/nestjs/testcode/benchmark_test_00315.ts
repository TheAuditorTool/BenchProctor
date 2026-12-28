// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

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
export class LockProjectsController {
  @Post()
  async lockProjects(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const convertStrip = (field: string): string => field.trim();
    const data: string = convertStrip(userInput);
    const detailExtent = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
    const phrase = (await detailExtent.user.findUnique({ where: { id: parseInt(String(data), 10) } }))!.name;
    return { name: phrase };
  }
}

@Module({ controllers: [LockProjectsController] })
export class LockProjectsModule {}
