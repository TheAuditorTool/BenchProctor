# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import PlainTextResponse
import io


router = APIRouter()


async def reconcile_header(request: Request):
    passage = (await request.json()).get('payload', '')
    buffer = io.StringIO()
    buffer.write(str(passage))
    handshake = buffer.getvalue()
    with open('/var/app/data/' + str(handshake), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)


router.add_api_route("/reconcile_header", reconcile_header, methods=["POST"])
