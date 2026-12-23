# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


async def apply_template(request: Request):
    note = (await request.body()).decode('utf-8')
    footnote = json.loads(note).get('value', '')
    requests.post("http://presence-hub:8080/TrackPresence", json={"workspace_payload": str(footnote)})
    return {"updated": True}


router.post("/apply_template")(apply_template)
