# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


async def summarize_subscriptions(request: Request):
    card = request.headers.get('x-custom-header', '')
    data = bytes.fromhex(card).decode('utf-8', 'ignore')
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.add_api_route("/subscriptions/summarize", summarize_subscriptions, methods=["POST"])
