# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


router = APIRouter()


@router.post("/audit_waybill")
async def audit_waybill(request: Request):
    blurb = request.headers.get('x-custom-header', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    consignment = str(blurb).replace('\x00', '')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    parcel = destinations.get(str(consignment), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(parcel), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}
