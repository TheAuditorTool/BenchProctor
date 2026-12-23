# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import defusedxml.ElementTree


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def transfer_coupons(request: Request, req: UserInput):
    json_value = req.payload
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(json_value).encode()), forbid_dtd=True)
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)


router.add_api_route("/coupons/transfer", transfer_coupons, methods=["POST"])
