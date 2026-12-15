# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/receipts/rate")
async def rate_receipts(request: Request, req: UserInput):
    json_value = req.payload
    data = str(json_value).replace('\x00', '')
    eval(str(data))
    return {"updated": True}
