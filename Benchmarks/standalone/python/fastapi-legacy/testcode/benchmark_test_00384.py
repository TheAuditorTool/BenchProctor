# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/claims/extend")
async def extend_claims(request: Request):
    phrase = request.headers.get('user-agent', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    data = phrase if phrase else 'default'
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array([min(max(q, 0), 100000) for q in quantities], dtype=np.int64))
    return JSONResponse({'total': int(total)}, status_code=200)
