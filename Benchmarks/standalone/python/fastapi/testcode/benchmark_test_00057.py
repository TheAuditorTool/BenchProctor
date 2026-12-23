# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


async def unlock_vouchers(request: Request):
    chunk = request.headers.get('x-forwarded-host', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    def rework_tile(item_tile):
        return item_tile.strip()
    data = rework_tile(chunk)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
