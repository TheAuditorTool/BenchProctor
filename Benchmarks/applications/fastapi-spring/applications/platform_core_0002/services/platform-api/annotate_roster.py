# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from app_runtime import db


router = APIRouter()


@router.api_route("/annotate_roster", methods=["POST"])
async def annotate_roster(request: Request):
    subject = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    persona = subject if subject else 'default'
    with httpx.Client(base_url=str(persona), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}
