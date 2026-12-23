# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def build_changelog(request: Request):
    caption = (request.headers.getlist('x-tag') or [''])[0]
    entries = {'value': caption}
    headline = entries.get('value', '')
    requests.post("http://approval-gate:8080/RequestApproval", json={"delivery_payload": str(headline)})
    return {"updated": True}


router.post("/build_changelog")(build_changelog)
