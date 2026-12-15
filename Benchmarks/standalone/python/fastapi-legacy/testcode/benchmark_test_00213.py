# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/plans/activate")
async def activate_plans(request: Request):
    referer_value = request.headers.get('referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    reader = make_reader(referer_value)
    data = reader()
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    processed = target
    return Response(headers={'Refresh': '0; url=' + str(processed)})
