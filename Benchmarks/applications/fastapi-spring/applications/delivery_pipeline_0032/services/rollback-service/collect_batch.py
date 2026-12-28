# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
from app_runtime import redis_client


router = APIRouter()


@router.api_route("/collect_batch", methods=["POST"])
async def collect_batch(request: Request):
    note = redis_client.get('user_data')
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    summary = ','.join(parts)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(summary))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
