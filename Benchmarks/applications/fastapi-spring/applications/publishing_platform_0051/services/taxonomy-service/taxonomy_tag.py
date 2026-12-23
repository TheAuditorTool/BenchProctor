# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


@router.post("/tag_taxonomy")
async def tag_taxonomy(request: Request):
    note = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    pending = list(str(note).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    byline = ','.join(collected)
    requests.post("http://preview-renderer:8080/RenderPreview", json={"publishing_payload": str(byline)})
    return {"updated": True}
