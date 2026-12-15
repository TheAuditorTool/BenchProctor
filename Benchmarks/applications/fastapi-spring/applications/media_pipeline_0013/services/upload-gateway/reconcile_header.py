# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment


router = APIRouter()


@router.post("/reconcile_header")
async def reconcile_header(request: Request):
    synopsis = request.headers.get('x-custom-header', '')
    if synopsis:
        montage = synopsis
    else:
        montage = ''
    return HTMLResponse(Environment(autoescape=True).from_string('{{ value }}').render(value=montage))
