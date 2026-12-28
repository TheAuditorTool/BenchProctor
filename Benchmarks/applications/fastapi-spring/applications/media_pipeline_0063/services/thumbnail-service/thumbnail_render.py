# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


@router.post("/render_thumbnail")
async def render_thumbnail(request: Request):
    snippet = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    montage = '{}'.format(snippet)
    requests.post("http://metadata-index:8080/IndexMetadata", json={"media_payload": str(montage)})
    return {"updated": True}
