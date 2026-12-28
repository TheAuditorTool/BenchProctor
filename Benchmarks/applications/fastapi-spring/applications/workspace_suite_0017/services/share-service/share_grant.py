# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/grant_share", methods=["POST"])
async def grant_share(request: Request):
    phrase = request.headers.get('accept', '')
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    footnote = ','.join(parts)
    requests.post("http://document-collab:8080/EditDocument", json={"workspace_payload": str(footnote)})
    return {"updated": True}
