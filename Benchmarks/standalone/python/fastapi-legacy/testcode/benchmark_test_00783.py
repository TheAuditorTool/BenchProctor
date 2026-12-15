# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def reopen_receipts(request: Request):
    origin_value = request.headers.get('origin', '')
    parts = []
    for token in str(origin_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    requests.head(str(data), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/receipts/reopen", reopen_receipts, methods=["POST"])
