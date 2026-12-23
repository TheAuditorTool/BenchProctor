# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import re
from fastapi.responses import JSONResponse
import io
import jsonschema


router = APIRouter()


@router.post("/compact_roster")
async def compact_roster(request: Request):
    passage = request.headers.get('accept', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(passage))
    verdict = buffer.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", verdict):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    shutil.copy('/var/app/data/' + str(verdict), '/var/app/exports/')
    return {"updated": True}
