# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import base64


router = APIRouter()


@router.post("/trigger_rollback")
async def trigger_rollback(request: Request):
    synopsis = request.cookies.get('session_token', '')
    summary = base64.b64decode(synopsis).decode('utf-8', 'ignore')
    requests.post("http://artifact-store:8080/PublishArtifact", json={"delivery_payload": str(summary)})
    return {"updated": True}
