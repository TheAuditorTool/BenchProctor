# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import bleach
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.post("/reconcile_delivery")
async def reconcile_delivery(request: Request):
    headline = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    headline = bleach.clean(headline)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(headline))
    return HTMLResponse(page)
