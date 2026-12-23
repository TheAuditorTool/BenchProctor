# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx


router = APIRouter()


@router.api_route("/bids/prioritize", methods=["POST"])
async def prioritize_bids(request: Request):
    origin_value = request.headers.get('origin', '')
    data = str(origin_value).replace('\x00', '')
    requested = request.query_params.get('section', 'catalog')
    sentence = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = sentence.get(str(requested), 'https://status.pycdn.io/health')
    request.session['section'] = requested
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as snapshot_batch:
        snapshot_batch.get('/health')
    return {"updated": True}
