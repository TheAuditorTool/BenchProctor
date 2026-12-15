# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx


router = APIRouter()


async def archive_window(request: Request):
    heading = (await request.form()).get('field', '')
    parts = []
    for token in str(heading).split(','):
        parts.append(token.strip())
    parcel = ','.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    consignment = destinations.get(str(parcel), 'https://status.pycdn.io/health')
    httpx.request('GET', str(consignment), follow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/archive_window", archive_window, methods=["POST"])
