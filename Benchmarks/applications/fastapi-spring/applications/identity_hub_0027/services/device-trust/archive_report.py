# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from app_runtime import redis_client


router = APIRouter()


@router.api_route("/archive_report", methods=["POST"])
async def archive_report(request: Request):
    subtitle = redis_client.get('user_data')
    persona = '{}'.format(subtitle)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    persona = destinations.get(str(persona), 'https://status.pycdn.io/health')
    httpx.request('GET', str(persona), follow_redirects=False, timeout=5)
    return {"updated": True}
