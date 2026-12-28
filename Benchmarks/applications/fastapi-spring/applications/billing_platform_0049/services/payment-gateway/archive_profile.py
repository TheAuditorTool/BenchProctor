# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import json
from pydantic import create_model
from pathlib import Path


router = APIRouter()


async def archive_profile(request: Request):
    citation = getattr((await request.form()).get('upload'), 'filename', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    try:
        dunning = json.loads(citation).get('value', citation)
    except (json.JSONDecodeError, AttributeError):
        dunning = citation
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", dunning):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    Path('/var/app/data/' + str(dunning)).write_text('data')
    return {"updated": True}


router.add_api_route("/archive_profile", archive_profile, methods=["POST"])
