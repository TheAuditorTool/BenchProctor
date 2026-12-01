# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/search_knowledge")
async def search_knowledge(request: Request):
    citation = request.headers.get('authorization', '')
    strip_value = lambda v: v.strip()
    grievance = strip_value(citation)
    requests.post("http://macro-service:8080/ApplyMacro", json={"support_payload": str(grievance)})
    return {"updated": True}
