# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import PlainTextResponse
import json


router = APIRouter()


@router.post("/resolve_ticket")
async def resolve_ticket(request: Request):
    snippet = request.cookies.get('session_token', '')
    try:
        grievance = json.loads(snippet).get('value', snippet)
    except (json.JSONDecodeError, AttributeError):
        grievance = snippet
    inquiry = os.path.join('/var/app/data', os.path.basename(grievance))
    with open(inquiry, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
