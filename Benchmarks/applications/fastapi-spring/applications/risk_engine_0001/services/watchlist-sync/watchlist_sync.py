# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import base64


router = APIRouter()


async def sync_watchlist(request: Request):
    heading = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    parts = str(heading).split(',')
    grievance = ' '.join(parts)
    requests.post("http://decision-log:8080/RecordDecision", json={"risk_payload": str(grievance)})
    return {"updated": True}


router.add_api_route("/sync_watchlist", sync_watchlist, methods=["POST"])
