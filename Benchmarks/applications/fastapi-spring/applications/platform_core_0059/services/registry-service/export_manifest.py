# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/export_manifest")
async def export_manifest(request: Request):
    summary = request.headers.get('x-forwarded-for', '')
    handshake = '%s' % (summary,)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(handshake))), allow_pickle=False)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
