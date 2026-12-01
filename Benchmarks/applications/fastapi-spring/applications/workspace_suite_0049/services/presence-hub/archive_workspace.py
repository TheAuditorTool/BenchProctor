# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/archive_workspace")
async def archive_workspace(request: Request):
    synopsis = (await request.json()).get('payload', '')
    transcript = ' '.join(str(synopsis).split())
    parsed = json.loads(transcript)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
