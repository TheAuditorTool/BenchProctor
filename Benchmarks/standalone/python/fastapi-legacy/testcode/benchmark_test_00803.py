# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from dataclasses import dataclass
import urllib.parse


@dataclass
class ChronicleBlock:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/cancel")
async def cancel_rosters(request: Request):
    origin_value = request.headers.get('origin', '')
    notice = ChronicleBlock(payload=origin_value)
    data = notice.payload
    requested = request.query_params.get('area', '')
    if requested:
        snapshot_entry = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = snapshot_entry.get(str(requested), 'https://status.pycdn.io/health')
        request.session['area'] = requested
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.get(str(data), allow_redirects=False)
    return {"updated": True}
