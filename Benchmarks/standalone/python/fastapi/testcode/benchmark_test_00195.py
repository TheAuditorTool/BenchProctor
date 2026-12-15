# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi import Form
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/seasons/summarize")
async def summarize_seasons(request: Request, field: str = Form('')):
    field_value = field
    def normalize(value):
        return value.strip()
    data = normalize(field_value)
    digest = hashlib.new('blake2b', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
