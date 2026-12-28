# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


async def track_presence(request: Request):
    note = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    footnote = ' '.join(str(note).split())
    requests.post("http://document-collab:8080/EditDocument", json={"workspace_payload": str(footnote)})
    return {"updated": True}


router.post("/track_presence")(track_presence)
