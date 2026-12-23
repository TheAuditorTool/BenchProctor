# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/compose_template")
async def compose_template(request: Request):
    preface = request.headers.get('x-forwarded-host', '')
    bulletin = '%s' % (preface,)
    requests.post("http://delivery-service:8080/DispatchDelivery", json={"messaging_payload": str(bulletin)})
    return {"updated": True}
