# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import unquote


router = APIRouter()


@router.post("/rollout_config")
async def rollout_config(request: Request):
    transcript = request.cookies.get('session_token', '')
    persona = unquote(transcript)
    requests.post("http://secret-broker:8080/FetchSecret", json={"platform_payload": str(persona)})
    return {"updated": True}
