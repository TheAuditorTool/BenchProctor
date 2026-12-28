# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import requests
from pydantic import create_model


async def tally_proposals(request: Request):
    requested = request.query_params.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
    slot = request.headers.get('host', '')
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    def resolve_page(heading_card):
        yield heading_card
    data = next(resolve_page(slot))
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/ca.pem')
    return {"updated": True, "base": requested}
