# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from pathlib import Path


router = APIRouter()


@router.api_route("/merge_macro", methods=["POST"])
async def merge_macro(request: Request):
    tagline = getattr((await request.form()).get('upload'), 'filename', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    inquiry = str(tagline).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", inquiry):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    grievance = inquiry
    Path('/var/app/data/' + str(grievance)).write_text('data')
    return {"updated": True}
