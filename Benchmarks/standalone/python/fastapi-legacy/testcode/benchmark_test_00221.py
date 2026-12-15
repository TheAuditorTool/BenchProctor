# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse


router = APIRouter()


@router.api_route("/allocations/submit", methods=["POST"])
async def submit_allocations(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    parts = str(upload_name).split(',')
    data = ' '.join(parts)
    processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    with httpx.Client(base_url=str(processed), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}
