# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from pathlib import Path


router = APIRouter()


@router.post("/validate_webhook")
async def validate_webhook(request: Request):
    excerpt = (await request.form()).get('field', '')
    try:
        handshake = json.loads(excerpt).get('value', excerpt)
    except (json.JSONDecodeError, AttributeError):
        handshake = excerpt
    Path('/var/app/data/' + str(handshake)).write_text('data')
    return {"updated": True}
