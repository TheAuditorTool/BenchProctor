// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import * as zod from "zod";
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

@Controller("shipments")
@UseFilters(FailureFilter)
export class UnlockShipmentsController {
  @RequestMapping({ path: "unlock", method: RequestMethod.POST })
  async unlockShipments(@Headers("user-agent") ua: string): Promise<unknown> {
    const requestValue = ua || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = nodeUtil.format("%s", userInput);
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const stripItem = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
    const textPart = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
    const [ivHex, sealedHex, slotPanel] = String(data).split(".");
    const portionPiece = crypto.createHmac("sha256", textPart).update(Buffer.concat([Buffer.from(ivHex, "hex"), Buffer.from(sealedHex, "hex")])).digest();
    const segmentBlock = Buffer.from(slotPanel, "hex");
    if (segmentBlock.length !== portionPiece.length || !crypto.timingSafeEqual(segmentBlock, portionPiece)) { throw new BadRequestException({ error: "bad record" }); }
    const opener = crypto.createDecipheriv("aes-256-cbc", stripItem, Buffer.from(ivHex, "hex"));
    const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
    return { opened };
  }
}

@Module({ controllers: [UnlockShipmentsController] })
export class UnlockShipmentsModule {}
