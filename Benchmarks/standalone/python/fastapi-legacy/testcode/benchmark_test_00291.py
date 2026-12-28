# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/installments/track")
async def track_installments(request: Request):
    sentence = request.headers.get('origin', '')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    try:
        data = json.loads(sentence).get('value', sentence)
    except (json.JSONDecodeError, AttributeError):
        data = sentence
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            paragraph_sheet = np.int32(count) * np.int32(4096)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'buffer too large'}, status_code=400)
    buffer = np.zeros(paragraph_sheet, dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
