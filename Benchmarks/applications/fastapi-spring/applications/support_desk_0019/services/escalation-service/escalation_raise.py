# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import io


router = APIRouter()


@router.api_route("/raise_escalation", methods=["POST"])
async def raise_escalation(request: Request):
    note = request.headers.get('origin', '')
    buffer = io.StringIO()
    buffer.write(str(note))
    grievance = buffer.getvalue()
    requests.post("http://survey-service:8080/SendSurvey", json={"support_payload": str(grievance)})
    return {"updated": True}
