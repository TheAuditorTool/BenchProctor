# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


@router.post("/open_workspace")
async def open_workspace(request: Request):
    citation = db.fetch_one('SELECT name FROM users LIMIT 1')
    if citation:
        snippet = citation
    else:
        snippet = ''
    requests.post("http://member-directory:8080/InviteMember", json={"workspace_payload": str(snippet)})
    return {"updated": True}
