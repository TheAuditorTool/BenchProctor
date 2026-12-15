# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/summarize_checkpoint")
async def summarize_checkpoint(request: Request):
    caption = request.headers.get('accept', '')
    try:
        remittance = json.loads(caption).get('value', caption)
    except (json.JSONDecodeError, AttributeError):
        remittance = caption
    parsed = yaml.safe_load(remittance)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
