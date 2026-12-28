# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/grant_share")
async def grant_share(request: Request):
    notice = request.headers.get('x-forwarded-host', '')
    def normalize(value):
        return value.strip()
    memo = normalize(notice)
    requests.post("http://document-collab:8080/EditDocument", json={"workspace_payload": str(memo)})
    return {"updated": True}
