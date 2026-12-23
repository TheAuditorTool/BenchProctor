# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.api_route("/prune_carrier", methods=["POST"])
async def prune_carrier(request: Request):
    footnote = request.headers.get('x-custom-header', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    consignment = ','.join(map(str.strip, str(footnote).split(',')))
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    consignment = destinations.get(str(consignment), 'https://status.pycdn.io/health')
    requests.head(str(consignment), allow_redirects=False, timeout=5)
    return {"updated": True}
