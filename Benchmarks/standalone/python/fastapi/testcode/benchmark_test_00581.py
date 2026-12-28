# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi import Form
from fastapi.responses import JSONResponse
from pydantic import create_model


def collect_entry(quote):
    def assemble_line():
        return quote.strip()
    return assemble_line

router = APIRouter()


@router.post("/pledges/reconcile")
async def reconcile_pledges(request: Request, field: str = Form('')):
    row_line = field
    row_line = create_model('_RequestModel', value=(str | None, None))(value=row_line).value
    cell = collect_entry(row_line)
    data = cell()
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
