# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


async def prune_comment(request: Request):
    caption = request.headers.get('x-custom-header', '')
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    synopsis = ','.join(parts)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(synopsis))), allow_pickle=False)
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.post("/prune_comment")(prune_comment)
