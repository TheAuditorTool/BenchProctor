# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import json
from pydantic import create_model


router = APIRouter()


async def settle_listings(request: Request):
    referer_value = request.headers.get('referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    try:
        data = json.loads(referer_value).get('value', referer_value)
    except (json.JSONDecodeError, AttributeError):
        data = referer_value
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/listings/settle", settle_listings, methods=["POST"])
