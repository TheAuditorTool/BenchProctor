# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi import Form
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/milestones/pause")
async def pause_milestones(request: Request, field: str = Form('')):
    text = field
    try:
        data = json.loads(text).get('value', text)
    except (json.JSONDecodeError, AttributeError):
        data = text
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
