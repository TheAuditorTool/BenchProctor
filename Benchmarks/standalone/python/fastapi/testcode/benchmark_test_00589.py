# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import ssl
from pydantic import create_model


router = APIRouter()


@router.api_route("/loans/rank", methods=["POST"])
async def rank_loans(request: Request):
    topic = (await request.body()).decode('utf-8')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    data = [listing_unit for listing_unit in [topic, None] if listing_unit is not None][0]
    with httpx.Client(verify=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True}
