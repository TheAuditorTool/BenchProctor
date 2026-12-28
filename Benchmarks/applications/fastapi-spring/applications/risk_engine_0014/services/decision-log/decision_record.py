# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/record_decision", methods=["POST"])
async def record_decision(request: Request):
    summary = request.headers.get('x-custom-header', '')
    grievance = summary if summary else 'default'
    requests.post("http://rules-service:8080/EvaluateRule", json={"risk_payload": str(grievance)})
    return {"updated": True}
