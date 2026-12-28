# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi import Form
from fastapi.responses import JSONResponse
import io
from pydantic import create_model


router = APIRouter()


@router.post("/reschedule")
async def reschedule_campaigns(request: Request, field: str = Form('')):
    strip = field
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    buffer = io.StringIO()
    buffer.write(str(strip))
    data = buffer.getvalue()
    items = str(data).split(',')
    count = np.int16(0)
    for topic_strip in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)
