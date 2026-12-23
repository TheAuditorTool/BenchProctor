# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/sync_directory")
async def sync_directory(request: Request):
    passage = request.headers.get('accept', '')
    persona = passage if passage else 'default'
    requests.post("http://profile-api:8080/UpdateProfile", json={"identity_payload": str(persona)})
    return {"updated": True}
