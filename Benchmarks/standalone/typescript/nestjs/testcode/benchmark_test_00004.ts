// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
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

@Controller("wishlists")
@UseFilters(FailureFilter)
export class SuspendWishlistsController {
  @RequestMapping({ path: "suspend", method: RequestMethod.POST })
  async suspendWishlists(@Query("id") id: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = id || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).split(",").map((part) => part.trim()).join(",");
    res.append("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    return { created: true };
  }
}

@Module({ controllers: [SuspendWishlistsController] })
export class SuspendWishlistsModule {}
