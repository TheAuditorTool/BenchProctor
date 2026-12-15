# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.post("/annotate_promotion")
async def annotate_promotion(request: Request):
    transcript = request.headers.get('x-forwarded-host', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    voucher = ' '.join(str(transcript).split())
    content = Markup(Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(voucher)))
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
