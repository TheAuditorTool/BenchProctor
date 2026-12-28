# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from urllib.parse import unquote
from fastapi import Form
from fastapi.responses import JSONResponse
import re
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/donations/review")
async def review_donations(request: Request, field: str = Form('')):
    requested = request.query_params.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('direction=' + str(requested),))
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = unquote(field_value)
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}
