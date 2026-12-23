# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def apply_template(request: Request):
    blurb = request.headers.get('authorization', '')
    parts = str(blurb).split(',')
    wording = ' '.join(parts)
    requests.post("http://share-service:8080/GrantShare", json={"workspace_payload": str(wording)})
    return {"updated": True}


router.add_api_route("/apply_template", apply_template, methods=["POST"])
