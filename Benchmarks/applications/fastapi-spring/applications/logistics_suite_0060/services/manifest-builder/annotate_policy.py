# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse
from pydantic import create_model


router = APIRouter()


async def annotate_policy(request: Request):
    wording = request.headers.get('x-custom-header', '')
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    strip_value = lambda v: v.strip()
    parcel = strip_value(wording)
    parcel = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(parcel), '')
    httpx.request('GET', str(parcel), follow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/annotate_policy", annotate_policy, methods=["POST"])
