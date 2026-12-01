# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/enrich_checkpoint")
async def enrich_checkpoint(request: Request):
    citation = (await request.form()).get('field', '')
    remittance = citation if citation else 'default'
    return StreamingResponse(iter([Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(remittance))]), media_type='text/html')
