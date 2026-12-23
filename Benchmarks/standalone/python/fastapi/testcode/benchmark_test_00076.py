# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import SHA256
from fastapi.responses import JSONResponse
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/bookings/tally", methods=["POST"])
async def tally_bookings(request: Request):
    piece = request.headers.get('origin', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    data = RequestPayload(piece).value
    digest = SHA256.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
