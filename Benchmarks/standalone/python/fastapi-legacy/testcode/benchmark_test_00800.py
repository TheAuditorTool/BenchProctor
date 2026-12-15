# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import io
from pydantic import create_model


router = APIRouter()


@router.post("/list")
async def list_carts(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    buffer = io.StringIO()
    buffer.write(str(auth_header))
    data = buffer.getvalue()
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)
