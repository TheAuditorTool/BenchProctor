# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse
from pydantic import create_model


router = APIRouter()


async def rotate_bundle(request: Request):
    subject = (request.headers.getlist('x-tag') or [''])[0]
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    parts = str(subject).split(',')
    arrears = ' '.join(parts)
    arrears = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(arrears), '')
    with httpx.Client(base_url=str(arrears), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}


router.add_api_route("/rotate_bundle", rotate_bundle, methods=["POST"])
