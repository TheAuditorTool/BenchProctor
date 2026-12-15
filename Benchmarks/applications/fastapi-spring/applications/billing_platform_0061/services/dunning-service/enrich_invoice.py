# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from jinja2 import Environment
import json
from pydantic import create_model


router = APIRouter()


@router.api_route("/enrich_invoice", methods=["POST"])
async def enrich_invoice(request: Request):
    footnote = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    remittance = str(footnote).replace('\x00', '')
    return StreamingResponse(iter([Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(remittance))]), media_type='text/html')
