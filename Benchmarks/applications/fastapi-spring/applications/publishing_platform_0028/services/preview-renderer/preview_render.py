# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import base64


router = APIRouter()


async def render_preview(request: Request):
    phrase = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    strip_value = lambda v: v.strip()
    byline = strip_value(phrase)
    requests.post("http://revision-store:8080/SaveRevision", json={"publishing_payload": str(byline)})
    return {"updated": True}


router.add_api_route("/render_preview", render_preview, methods=["POST"])
