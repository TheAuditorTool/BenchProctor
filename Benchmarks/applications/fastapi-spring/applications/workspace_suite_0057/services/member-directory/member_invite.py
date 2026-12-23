# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


async def invite_member(request: Request):
    note = requests.get('https://api.partner.example.com/v1/profile').text
    summary = json.loads(note).get('value', '')
    requests.post("http://template-store:8080/ApplyTemplate", json={"workspace_payload": str(summary)})
    return {"updated": True}


router.post("/invite_member")(invite_member)
