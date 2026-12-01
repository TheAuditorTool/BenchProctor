# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import unquote


router = APIRouter()


@router.post("/track_presence")
async def track_presence(request: Request):
    synopsis = request.query_params.get('id', '')
    transcript = unquote(synopsis)
    requests.post("http://member-directory:8080/InviteMember", json={"workspace_payload": str(transcript)})
    return {"updated": True}
