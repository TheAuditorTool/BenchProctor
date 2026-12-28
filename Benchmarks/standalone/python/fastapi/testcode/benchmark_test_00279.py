# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/prices/resume")
async def resume_prices(request: Request):
    part = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    row_field = {'value': part}
    data = row_field.get('value', '')
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    os.unlink('/var/app/data/' + str(data))
    return {"updated": True}
