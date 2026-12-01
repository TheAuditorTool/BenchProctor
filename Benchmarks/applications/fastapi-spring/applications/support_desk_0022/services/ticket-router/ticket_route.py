# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


@router.post("/route_ticket")
async def route_ticket(request: Request):
    snippet = db.fetch_one('SELECT text FROM comments LIMIT 1')
    kind = 'json' if str(snippet).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            grievance = str(snippet).strip()
        case _:
            grievance = str(snippet)
    requests.post("http://sla-monitor:8080/CheckSla", json={"support_payload": str(grievance)})
    return {"updated": True}
