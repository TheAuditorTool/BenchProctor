# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse
from pydantic import create_model


router = APIRouter()


@router.api_route("/payments/reconcile", methods=["POST"])
async def reconcile_payments(request: Request):
    sample = request.headers.get('host', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    data = str(sample).replace('\x00', '')
    requested = request.query_params.get('topic', 'status')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    request.session['topic'] = requested
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as tile_batch:
        tile_batch.get('/health')
    return {"updated": True}
