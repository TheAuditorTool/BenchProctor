# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import PlainTextResponse
import json
from app_runtime import db


router = APIRouter()


@router.post("/verify_manifest")
async def verify_manifest(request: Request):
    citation = db.fetch_one('SELECT text FROM comments LIMIT 1')
    try:
        grievance = json.loads(citation).get('value', citation)
    except (json.JSONDecodeError, AttributeError):
        grievance = citation
    with open('/var/app/data/' + str(grievance), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
