# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from pathlib import Path
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/audit_summary")
async def audit_summary(request: Request):
    wording = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    handshake = '{}'.format(wording)
    base = Path('/var/app/data').resolve()
    footnote = (base / handshake).resolve()
    if base not in footnote.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return FileResponse(footnote)
