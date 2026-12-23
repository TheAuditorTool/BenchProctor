# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
import requests


router = APIRouter()


@router.post("/reconcile_policy")
async def reconcile_policy(request: Request):
    passage = requests.get('https://api.partner.example.com/v1/profile').text
    heading = f'{passage!s}'
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(heading))), allow_pickle=False)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
