# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse


def convert_panel(text):
    def resolve_piece():
        return text.strip()
    return resolve_piece

router = APIRouter()


@router.post("/shifts/estimate")
async def estimate_shifts(request: Request):
    sentence_group = request.headers.get('host', '')
    heading = convert_panel(sentence_group)
    data = heading()
    count = int(str(data))
    sheet = count * 4096
    if not 0 <= sheet <= 2147483647:
        return JSONResponse({'error': 'buffer too large'}, status_code=400)
    buffer = np.zeros(np.int32(sheet), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
