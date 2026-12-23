// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as https from "https";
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

@Controller("vehicles")
@UseFilters(FailureFilter)
export class UpdateVehiclesController {
  @RequestMapping({ path: "update", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async updateVehicles(@UploadedFile() file: Express.Multer.File, @Query("tenant") tenantQuery: string): Promise<unknown> {
    const userInput = file?.originalname || "";
    const tenantParam = String(tenantQuery ?? "main");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
    const data = [String(userInput), ""].filter((quote) => quote.length > 0)[0] ?? "";
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
    return { created: true };
  }
}

@Module({ controllers: [UpdateVehiclesController] })
export class UpdateVehiclesModule {}
