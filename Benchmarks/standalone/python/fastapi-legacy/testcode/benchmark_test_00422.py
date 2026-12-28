# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import re
from fastapi.responses import JSONResponse
import json


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''
logging.basicConfig(level=logging.INFO)

router = APIRouter()


async def archive_enrollments(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = RequestPayload(nested_value).value
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True}


router.add_api_route("/enrollments/archive", archive_enrollments, methods=["POST"])
