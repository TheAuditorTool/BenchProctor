# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/archive")
async def archive_rentals(request: Request):
    element = (request.headers.getlist('x-tag') or [''])[0]
    data = RequestPayload(element).value
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
