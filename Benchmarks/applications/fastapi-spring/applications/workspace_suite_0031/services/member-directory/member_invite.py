# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json


router = APIRouter()


async def invite_member(request: Request):
    caption = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    synopsis = str(caption)[:1048576]
    requests.post("http://comment-service:8080/PostComment", json={"workspace_payload": str(synopsis)})
    return {"updated": True}


router.post("/invite_member")(invite_member)
