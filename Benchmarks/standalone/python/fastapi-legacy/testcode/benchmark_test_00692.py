# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from pydantic import create_model


class PortfolioColumn(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/track")
async def track_quotes(request: Request, req: PortfolioColumn):
    summary = req.payload
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    data = '{}'.format(summary)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(paragraph_column) <= 32 for paragraph_column in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)
