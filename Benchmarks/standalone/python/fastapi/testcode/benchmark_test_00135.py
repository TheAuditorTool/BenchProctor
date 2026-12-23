# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from Crypto.Hash import MD4
from fastapi.responses import JSONResponse
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def duplicate_agreements(request: Request):
    tile = request.headers.get('origin', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    data = RequestPayload(tile).value
    digest = MD4.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
