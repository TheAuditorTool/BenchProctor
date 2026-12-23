// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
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

@Controller("discounts")
@UseFilters(FailureFilter)
export class ConfirmDiscountsController {
  @RequestMapping({ path: "confirm", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async confirmDiscounts(@UploadedFile() file: Express.Multer.File, @Query("language") languageQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = nodeUtil.format("%s", userInput);
    res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
    const languageParam = String(languageQuery ?? "en");
    res.append("Set-Cookie", "__Secure-language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    return { created: true };
  }
}

@Module({ controllers: [ConfirmDiscountsController] })
export class ConfirmDiscountsModule {}
