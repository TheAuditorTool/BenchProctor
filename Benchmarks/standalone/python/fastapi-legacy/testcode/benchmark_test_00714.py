# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.post("/reassign")
async def reassign_listings(request: Request):
    fragment = request.headers.get('referer', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    if fragment:
        data = fragment
    else:
        data = ''
    requested = request.query_params.get('area', 'orders')
    item_extent = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = item_extent.get(str(requested), 'https://status.pycdn.io/health')
    requests.head(str(data), allow_redirects=False, timeout=5)
    return {"updated": True, "area": requested}
