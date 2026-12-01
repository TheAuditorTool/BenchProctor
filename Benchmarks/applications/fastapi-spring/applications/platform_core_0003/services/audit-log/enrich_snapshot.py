# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/enrich_snapshot")
async def enrich_snapshot(request: Request):
    excerpt = (await request.json()).get('payload', '')
    parts = []
    for token in str(excerpt).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    return HTMLResponse(Environment(autoescape=True).from_string('{{ value }}').render(value=persona))
