# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/reopen")
async def reopen_deliveries(request: Request):
    user_id = request.query_params.get('id', '')
    data = '%s' % str(user_id)
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    processed = target
    return RedirectResponse(url=str(processed))
