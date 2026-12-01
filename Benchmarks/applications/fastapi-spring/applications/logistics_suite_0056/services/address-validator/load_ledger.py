# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/load_ledger")
async def load_ledger(request: Request):
    snippet = request.headers.get('referer', '')
    parcel, _sep, _rest = str(snippet).partition('\x00')
    requests.get(str(parcel), allow_redirects=False)
    return {"updated": True}
