# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


router = APIRouter()


@router.api_route("/shipments/submit", methods=["POST"])
async def submit_shipments(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    processed = destinations.get(str(header_value), 'https://status.pycdn.io/health')
    httpx.request('GET', str(processed), follow_redirects=False, timeout=5)
    return {"updated": True}
