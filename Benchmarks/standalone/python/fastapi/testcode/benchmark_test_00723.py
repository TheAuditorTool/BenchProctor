# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import hmac
import os
from fastapi.responses import JSONResponse


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def reopen_contacts(request: Request):
    tile = (request.headers.getlist('x-tag') or [''])[0]
    data = RequestPayload(tile).value
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
