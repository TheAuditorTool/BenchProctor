# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from pydantic import BaseModel
from fastapi.responses import JSONResponse


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/reschedule")
async def reschedule_shipments(request: Request, req: UserInput):
    json_value = req.payload
    data = str(json_value).replace('\x00', '')
    remark = json.loads(data)
    return JSONResponse({'parsed': str(remark)}, status_code=200)
