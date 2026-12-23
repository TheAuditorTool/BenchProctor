# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import os


router = APIRouter()


async def resolve_config(request: Request):
    phrase = request.headers.get('user-agent', '')
    buffer = io.StringIO()
    buffer.write(str(phrase))
    bulletin = buffer.getvalue()
    snippet = os.path.join('/var/app/data', os.path.basename(bulletin))
    stream = io.FileIO(snippet)
    return StreamingResponse(stream, media_type='application/octet-stream')


router.add_api_route("/resolve_config", resolve_config, methods=["POST"])
