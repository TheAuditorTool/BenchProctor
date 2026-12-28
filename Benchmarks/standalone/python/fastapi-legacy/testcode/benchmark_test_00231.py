# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import requests
import ssl
from fastapi import Form
from pydantic import create_model


router = APIRouter()


async def schedule_warehouses(request: Request, field: str = Form('')):
    item = field
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    present_tile = lambda heading_leaf: heading_leaf.strip()
    data = present_tile(item)
    requested = request.query_params.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        request.session['quote'] = requested
    with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True}


router.add_api_route("/warehouses/schedule", schedule_warehouses, methods=["POST"])
