# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
from app_runtime import redis_client


router = APIRouter()


@router.post("/annotate_summary")
async def annotate_summary(request: Request):
    subject = redis_client.get('user_data')
    montage = base64.b64decode(subject).decode('utf-8', 'ignore')
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(montage))), allow_pickle=False)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
