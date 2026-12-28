# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def send_survey(request: Request, id: str):
    heading = request.path_params.get('id', '')
    parts = []
    for token in str(heading).split(','):
        parts.append(token.strip())
    grievance = ','.join(parts)
    requests.post("http://support-api:8080/CreateTicket", json={"support_payload": str(grievance)})
    return {"updated": True}


router.post("/send_survey/{id:path}")(send_survey)
