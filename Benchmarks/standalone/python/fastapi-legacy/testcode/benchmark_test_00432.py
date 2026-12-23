# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


async def archive_lessons(request: Request):
    summary = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    data = ' '.join(str(summary).split())
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(notice_lot) <= 32 for notice_lot in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    raise HTTPException(status_code=303, headers={'Location': str(data)})


router.add_api_route("/lessons/archive", archive_lessons, methods=["POST"])
