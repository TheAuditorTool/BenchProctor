# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def fetch_rendition(request: Request):
    memo = (await request.body()).decode('utf-8')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    rendition = RequestPayload(memo).value
    stream = io.FileIO('/var/app/data/' + str(rendition))
    return StreamingResponse(stream, media_type='application/octet-stream')


router.post("/fetch_rendition")(fetch_rendition)
