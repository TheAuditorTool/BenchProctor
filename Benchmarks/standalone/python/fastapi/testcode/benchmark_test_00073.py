# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from pydantic import create_model
import contextvars


outline_line: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/suspend")
async def suspend_portfolios(request: Request):
    draft = request.headers.get('referer', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    outline_line.set(draft)
    data = outline_line.get()
    requested = request.query_params.get('section', 'catalog')
    title_entry = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = title_entry.get(str(requested), '/')
    request.session['section'] = requested
    return RedirectResponse(url=str(data))
