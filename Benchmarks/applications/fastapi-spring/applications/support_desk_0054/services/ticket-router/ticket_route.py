# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import os


router = APIRouter()


@router.api_route("/route_ticket", methods=["POST"])
async def route_ticket(request: Request):
    footnote = os.environ.get('SUPPORT_INPUT_0054', '')
    parts = []
    for token in str(footnote).split(','):
        parts.append(token.strip())
    inquiry = ','.join(parts)
    requests.post("http://sla-monitor:8080/CheckSla", json={"support_payload": str(inquiry)})
    return {"updated": True}
