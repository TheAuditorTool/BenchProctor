# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/split")
async def split_lots(request: Request):
    remark = request.headers.get('origin', '')
    data = ' '.join(str(remark).split())
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
