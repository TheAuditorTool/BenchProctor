# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/rotate_decision")
async def rotate_decision(request: Request):
    passage = request.headers.get('origin', '')
    parsed = json.loads(passage)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
