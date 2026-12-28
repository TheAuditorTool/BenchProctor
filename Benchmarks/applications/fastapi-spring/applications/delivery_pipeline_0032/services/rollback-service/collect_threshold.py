# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.api_route("/collect_threshold", methods=["POST"])
async def collect_threshold(request: Request):
    note = request.headers.get('x-custom-header', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(note)
    summary = collected
    requests.head(str(summary), allow_redirects=False, timeout=5)
    return {"updated": True}
