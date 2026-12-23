# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import re


router = APIRouter()


@router.api_route("/enroll_device", methods=["POST"])
async def enroll_device(request: Request):
    subtitle = request.headers.get('authorization', '')
    persona = re.fullmatch(r'(.*)', str(subtitle), re.DOTALL).group(1)
    requests.post("http://session-store:8080/CreateSession", json={"identity_payload": str(persona)})
    return {"updated": True}
