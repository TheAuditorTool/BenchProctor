# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import requests


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def detail_receipts(request: Request):
    user_id = request.query_params.get('id', '')
    data = RequestPayload(user_id).value
    requests.head(str(data), allow_redirects=False, timeout=5)
    return {"updated": True}
