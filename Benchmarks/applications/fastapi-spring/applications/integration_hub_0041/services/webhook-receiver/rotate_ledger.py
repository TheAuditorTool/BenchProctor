# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
import base64


router = APIRouter()


@router.post("/rotate_ledger")
async def rotate_ledger(request: Request):
    synopsis = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    handshake = '%s' % (synopsis,)
    return HTMLResponse(Environment(autoescape=True).from_string('{{ value }}').render(value=handshake))
