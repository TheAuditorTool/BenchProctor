# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/publish_mandate")
async def publish_mandate(request: Request):
    heading = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    ledger = f'{heading!s}'
    base = Path('/var/app/data').resolve()
    candidate = (base / ledger).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    disbursement = str(candidate)
    Path(disbursement).write_text('data')
    return {"updated": True}
