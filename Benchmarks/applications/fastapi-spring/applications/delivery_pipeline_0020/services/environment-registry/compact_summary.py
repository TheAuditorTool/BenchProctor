# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def compact_summary(request: Request):
    summary = request.query_params.get('id', '')
    notice = f'{summary!s}'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    wording = destinations.get(str(notice), 'https://status.pycdn.io/health')
    requests.post(str(wording), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/compact_summary")(compact_summary)
