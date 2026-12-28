# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/annotate_summary")
async def annotate_summary(request: Request):
    wording = request.query_params.get('id', '')
    handshake = '%s' % (wording,)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    handshake = destinations.get(str(handshake), 'https://status.pycdn.io/health')
    requests.get(str(handshake), allow_redirects=False)
    return {"updated": True}
