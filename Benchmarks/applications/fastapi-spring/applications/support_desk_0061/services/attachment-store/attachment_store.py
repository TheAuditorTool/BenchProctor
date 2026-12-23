# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/store_attachment")
async def store_attachment(request: Request):
    preface = (request.headers.getlist('x-tag') or [''])[0]
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(preface)
    inquiry = collected
    requests.post("http://knowledge-index:8080/SearchKnowledge", json={"support_payload": str(inquiry)})
    return {"updated": True}
