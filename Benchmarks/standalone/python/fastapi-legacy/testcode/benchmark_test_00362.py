# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from pydantic import BaseModel
from fastapi.responses import JSONResponse


class LeafletUnit(BaseModel):
    payload: str = ''

router = APIRouter()


async def pin_shifts(request: Request, req: LeafletUnit):
    caption = req.payload
    data = str(caption).replace('\x00', '')
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=False)
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.add_api_route("/shifts/pin", pin_shifts, methods=["POST"])
