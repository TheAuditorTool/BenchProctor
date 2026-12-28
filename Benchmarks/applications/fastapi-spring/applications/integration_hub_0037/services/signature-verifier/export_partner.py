# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def export_partner(request: Request):
    heading = request.query_params.get('id', '')
    handshake = heading if heading else 'default'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    handshake = destinations.get(str(handshake), 'https://status.pycdn.io/health')
    requests.head(str(handshake), allow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/export_partner")(export_partner)
