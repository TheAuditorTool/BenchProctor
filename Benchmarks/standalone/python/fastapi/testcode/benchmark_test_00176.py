# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from urllib.parse import unquote
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/customers/schedule", methods=["POST"])
async def schedule_customers(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    data = unquote(multipart_value)
    items = str(data).split(',')
    panel = len(items)
    if not 0 <= panel <= 32767:
        return JSONResponse({'error': 'too many items'}, status_code=400)
    count = np.int16(panel)
    return JSONResponse({'count': int(count)}, status_code=200)
