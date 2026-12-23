# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json
from pydantic import create_model


router = APIRouter()


@router.api_route("/annotate_decision", methods=["POST"])
async def annotate_decision(request: Request):
    subtitle = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    parts = str(subtitle).split(',')
    grievance = ' '.join(parts)
    requests.get(str(grievance), allow_redirects=False)
    return {"updated": True}
