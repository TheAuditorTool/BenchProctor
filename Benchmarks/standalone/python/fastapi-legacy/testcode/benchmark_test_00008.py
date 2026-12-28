# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def pause_trips(request: Request):
    panel = request.query_params.get('id', '')
    remark_batch = {'value': panel}
    data = remark_batch.get('value', '')
    chunk = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = chunk.get(str(data), 'https://status.pycdn.io/health')
    requests.head(str(data), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/trips/pause", pause_trips, methods=["POST"])
