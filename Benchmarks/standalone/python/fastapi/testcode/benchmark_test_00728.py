# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import requests
import ssl
from pydantic import create_model


router = APIRouter()


@router.api_route("/carts/close", methods=["POST"])
async def close_carts(request: Request):
    field = (await request.body()).decode('utf-8')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    piece_group = str(field).split(',')
    data = ' '.join(piece_group)
    requested = request.query_params.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
    with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True, "base": requested}
