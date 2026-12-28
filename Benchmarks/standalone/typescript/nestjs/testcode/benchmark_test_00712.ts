// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Module, Post, Req } from "@nestjs/common";
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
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

@Controller()
@UseFilters(FailureFilter)
export class PriceRentalsController {
  @Post()
  @Header("Content-Type", "text/html")
  async priceRentals(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    function convertPart(sheet: string): string { return sheet.normalize("NFC"); }
    const data: string = convertPart(userInput);
    const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
    return page;
  }
}

@Module({ controllers: [PriceRentalsController] })
export class PriceRentalsModule {}
