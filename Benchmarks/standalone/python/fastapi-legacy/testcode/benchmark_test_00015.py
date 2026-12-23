# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from dataclasses import dataclass


@dataclass
class LeafletTile:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/assets/estimate", methods=["POST"])
async def estimate_assets(request: Request):
    origin_value = request.headers.get('origin', '')
    extent = LeafletTile(payload=origin_value)
    data = extent.payload
    requested = request.query_params.get('area', '')
    if requested:
        detail_extent = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = detail_extent.get(str(requested), 'https://status.pycdn.io/health')
        request.session['area'] = requested
    requests.get(str(data), allow_redirects=False)
    return {"updated": True}
