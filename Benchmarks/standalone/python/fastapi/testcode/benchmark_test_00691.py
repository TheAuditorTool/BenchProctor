# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi import Form
from fastapi.responses import JSONResponse
from pydantic import create_model


def condense_block(remark):
    def gather_unit():
        return remark.strip()
    return gather_unit

router = APIRouter()


@router.post("/payments/reassign")
async def reassign_payments(request: Request, field: str = Form('')):
    text_line = field
    text_line = create_model('_RequestModel', value=(str | None, None))(value=text_line).value
    section_entry = condense_block(text_line)
    data = section_entry()
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            clause_row = np.int32(count) * np.int32(4096)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'buffer too large'}, status_code=400)
    buffer = np.zeros(clause_row, dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
