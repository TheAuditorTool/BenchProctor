# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import io


router = APIRouter()


@router.post("/publish_ledger")
async def publish_ledger(request: Request):
    paragraph = request.headers.get('accept', '')
    buffer = io.StringIO()
    buffer.write(str(paragraph))
    verdict = buffer.getvalue()
    parsed = yaml.safe_load(verdict)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
