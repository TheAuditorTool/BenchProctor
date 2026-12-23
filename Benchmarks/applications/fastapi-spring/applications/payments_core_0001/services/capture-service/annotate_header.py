# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import json


router = APIRouter()


async def annotate_header(request: Request):
    phrase = (await request.body()).decode('utf-8')
    try:
        remittance = json.loads(phrase).get('value', phrase)
    except (json.JSONDecodeError, AttributeError):
        remittance = phrase
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    remittance = destinations.get(str(remittance), 'https://status.pycdn.io/health')
    httpx.request('GET', str(remittance), follow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/annotate_header", annotate_header, methods=["POST"])
