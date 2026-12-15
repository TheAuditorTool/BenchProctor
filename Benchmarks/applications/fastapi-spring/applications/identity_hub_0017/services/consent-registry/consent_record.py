# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def record_consent(request: Request):
    notice = (await request.form()).get('field', '')
    persona = ','.join(map(str.strip, str(notice).split(',')))
    requests.post("http://mfa-service:8080/VerifyMfa", json={"identity_payload": str(persona)})
    return {"updated": True}


router.post("/record_consent")(record_consent)
