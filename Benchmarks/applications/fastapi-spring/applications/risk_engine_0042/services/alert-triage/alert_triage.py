# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def triage_alert(request: Request):
    notice = (await request.body()).decode('utf-8')
    verdict = '{}'.format(notice)
    requests.post("http://decision-log:8080/RecordDecision", json={"risk_payload": str(verdict)})
    return {"updated": True}


router.add_api_route("/triage_alert", triage_alert, methods=["POST"])
