# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx


router = APIRouter()


async def compact_bundle(request: Request):
    passage = request.headers.get('origin', '')
    handshake = f'{passage!s}'
    httpx.request('GET', str(handshake), follow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/compact_bundle", compact_bundle, methods=["POST"])
