# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi import Form
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/tally")
async def tally_leads(request: Request, field: str = Form('')):
    title = field
    def reshape_block(piece_block):
        return piece_block.strip()
    data = reshape_block(title)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
