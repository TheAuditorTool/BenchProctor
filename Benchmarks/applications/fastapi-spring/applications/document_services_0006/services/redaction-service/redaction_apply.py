# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def apply_redaction(request: Request):
    memo = (await request.json()).get('payload', '')
    strip_value = lambda v: v.strip()
    addendum = strip_value(memo)
    requests.post("http://archive-store:8080/StoreArchive", json={"documents_payload": str(addendum)})
    return {"updated": True}


router.add_api_route("/apply_redaction", apply_redaction, methods=["POST"])
