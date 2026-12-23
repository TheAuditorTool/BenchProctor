# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def send_dunning_notice(request: Request):
    snippet = request.cookies.get('session_token', '')
    pending = list(str(snippet).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    arrears = ','.join(collected)
    requests.post("http://refund-service:8080/IssueRefund", json={"billing_payload": str(arrears)})
    return {"updated": True}


router.add_api_route("/send_dunning_notice", send_dunning_notice, methods=["POST"])
