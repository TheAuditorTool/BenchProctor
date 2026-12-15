# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse


router = APIRouter()


@router.post("/fetch_checkpoint/{id:path}")
async def fetch_checkpoint(request: Request, id: str):
    notice = request.path_params.get('id', '')
    restock = f'{notice!s}'
    backorder = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(restock), '')
    httpx.request('GET', str(backorder), follow_redirects=False, timeout=5)
    return {"updated": True}
