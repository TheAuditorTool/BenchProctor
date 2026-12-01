# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from dataclasses import dataclass
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/provision_channel")
async def provision_channel(request: Request):
    footnote = db.fetch_one('SELECT name FROM users LIMIT 1')
    form = FormData(payload=footnote)
    bulletin = form.payload
    requests.post("http://template-service:8080/ComposeTemplate", json={"messaging_payload": str(bulletin)})
    return {"updated": True}
