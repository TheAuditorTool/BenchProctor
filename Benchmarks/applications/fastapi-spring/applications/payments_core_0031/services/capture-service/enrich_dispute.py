# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.api_route("/enrich_dispute", methods=["POST"])
async def enrich_dispute(request: Request):
    notice = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    parts = str(notice).split(',')
    disbursement = ' '.join(parts)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(disbursement))
    return HTMLResponse(page)
