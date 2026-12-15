# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/lookup_sku")
async def lookup_sku(request: Request):
    notice = request.headers.get('referer', '')
    restock = RequestPayload(notice).value
    requests.post("http://stock-ledger:8080/AdjustStock", json={"inventory_payload": str(restock)})
    return {"updated": True}
