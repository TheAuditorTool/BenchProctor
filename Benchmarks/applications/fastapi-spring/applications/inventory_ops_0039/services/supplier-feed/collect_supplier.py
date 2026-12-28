# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
import re


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def collect_supplier(request: Request):
    snippet = (await request.json()).get('payload', '')
    backorder = RequestPayload(snippet).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(backorder)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    shutil.copy('/var/app/data/' + str(backorder), '/var/app/exports/')
    return {"updated": True}


router.post("/collect_supplier")(collect_supplier)
