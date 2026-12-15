# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


@router.api_route("/evaluate_flag", methods=["POST"])
async def evaluate_flag(request: Request):
    note = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    persona = note if note else 'default'
    requests.post("http://job-service:8080/ScheduleJob", json={"platform_payload": str(persona)})
    return {"updated": True}
