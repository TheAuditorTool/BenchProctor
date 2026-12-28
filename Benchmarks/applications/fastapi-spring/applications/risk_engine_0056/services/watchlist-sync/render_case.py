# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx


router = APIRouter()


async def render_case(request: Request):
    tagline = getattr((await request.form()).get('upload'), 'filename', '')
    strip_value = lambda v: v.strip()
    grievance = strip_value(tagline)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    grievance = destinations.get(str(grievance), 'https://status.pycdn.io/health')
    httpx.request('GET', str(grievance), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/render_case")(render_case)
