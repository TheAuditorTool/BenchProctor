# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/resolve_ledger/{id:path}")
async def resolve_ledger(request: Request, id: str):
    heading = request.path_params.get('id', '')
    _request_value.set(heading)
    backorder = _request_value.get()
    voucher = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(backorder), '')
    requests.get(str(voucher), allow_redirects=False)
    return {"updated": True}
