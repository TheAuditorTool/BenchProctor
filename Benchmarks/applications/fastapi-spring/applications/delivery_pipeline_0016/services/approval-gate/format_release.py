# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from app_runtime import redis_client


router = APIRouter()


async def format_release(request: Request):
    synopsis = redis_client.get('user_data')
    summary, _sep, _rest = str(synopsis).partition('\x00')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    summary = destinations.get(str(summary), 'https://status.pycdn.io/health')
    httpx.request('GET', str(summary), follow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/format_release", format_release, methods=["POST"])
