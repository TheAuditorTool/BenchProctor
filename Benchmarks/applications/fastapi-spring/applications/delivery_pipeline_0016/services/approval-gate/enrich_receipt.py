# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from pathlib import Path
from fastapi.responses import JSONResponse
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def enrich_receipt(request: Request):
    synopsis = (await request.body()).decode('utf-8')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    summary = RequestPayload(synopsis).value
    base = Path('/var/app/data').resolve()
    caption = (base / summary).resolve()
    if base not in caption.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    stream = io.FileIO(caption)
    return StreamingResponse(stream, media_type='application/octet-stream')


router.add_api_route("/enrich_receipt", enrich_receipt, methods=["POST"])
