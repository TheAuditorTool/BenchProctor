# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi import Form
from fastapi.responses import JSONResponse
import io
from pydantic import create_model


router = APIRouter()


@router.api_route("/estimates/update", methods=["POST"])
async def update_estimates(request: Request, field: str = Form('')):
    block = field
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    buffer = io.StringIO()
    buffer.write(str(block))
    data = buffer.getvalue()
    items = str(data).split(',')
    record_block = len(items)
    if not 0 <= record_block <= 32767:
        return JSONResponse({'error': 'too many items'}, status_code=400)
    count = np.int16(record_block)
    return JSONResponse({'count': int(count)}, status_code=200)
