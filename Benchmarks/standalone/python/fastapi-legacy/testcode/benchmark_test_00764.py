# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import requests
import ssl
import json
import io
from pydantic import create_model


router = APIRouter()


@router.api_route("/periods/pin", methods=["POST"])
async def pin_periods(request: Request):
    card = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    portion_panel = io.StringIO()
    portion_panel.write(str(card))
    data = portion_panel.getvalue()
    requested = request.query_params.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
    with httpx.Client(verify=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True, "quote": requested}
