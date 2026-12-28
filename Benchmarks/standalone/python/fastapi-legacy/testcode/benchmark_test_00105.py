# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pathlib import Path
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/rewards/track")
async def track_rewards(request: Request):
    caption = request.headers.get('accept', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    data = '%s' % (caption,)
    requested = request.query_params.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    heading_strip = Path('/var/app/data').resolve()
    checked_path = (heading_strip / data).resolve()
    if heading_strip not in checked_path.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return {"updated": True, "tab": requested}
