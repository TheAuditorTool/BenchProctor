# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from pathlib import Path
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/resolve_digest")
async def resolve_digest(request: Request):
    note = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    montage, _sep, _rest = str(note).partition('\x00')
    base = Path('/var/app/data').resolve()
    candidate = (base / montage).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    rendition = str(candidate)
    shutil.copy(rendition, '/var/app/exports/')
    return {"updated": True}
