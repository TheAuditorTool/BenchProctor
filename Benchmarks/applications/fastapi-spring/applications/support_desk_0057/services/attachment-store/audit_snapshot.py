# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/audit_snapshot")
async def audit_snapshot(request: Request):
    note = request.headers.get('origin', '')
    grievance = note if note else 'default'
    requests.post(str(grievance), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}
