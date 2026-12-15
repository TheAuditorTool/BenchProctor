# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/stream_activity")
async def stream_activity(request: Request):
    snippet = (request.headers.getlist('x-tag') or [''])[0]
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(snippet)
    note = collected
    requests.post("http://template-store:8080/ApplyTemplate", json={"workspace_payload": str(note)})
    return {"updated": True}
