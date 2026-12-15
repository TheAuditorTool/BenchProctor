# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def prune_batch(request: Request):
    synopsis = request.headers.get('authorization', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    byline = RequestPayload(synopsis).value
    allowed = {'config.json', 'index.html', 'readme.md'}
    if byline not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    addendum = '/var/app/data/' + byline
    os.unlink(addendum)
    return {"updated": True}


router.add_api_route("/prune_batch", prune_batch, methods=["POST"])
