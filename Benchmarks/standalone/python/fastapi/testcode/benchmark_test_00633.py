# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import io


router = APIRouter()


@router.post("/review")
async def review_portfolios(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    buffer = io.StringIO()
    buffer.write(str(xml_value))
    data = buffer.getvalue()
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
