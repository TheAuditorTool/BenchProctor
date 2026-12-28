# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/store_attachment")
async def store_attachment(request: Request):
    note = request.headers.get('x-forwarded-host', '')
    grievance, _sep, _rest = str(note).partition('\x00')
    requests.post("http://macro-service:8080/ApplyMacro", json={"support_payload": str(grievance)})
    return {"updated": True}
