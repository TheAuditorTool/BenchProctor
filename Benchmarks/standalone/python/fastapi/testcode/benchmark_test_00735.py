# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi import Form
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import jsonschema


router = APIRouter()


@router.post("/periods/detail")
async def detail_periods(request: Request, field: str = Form('')):
    requested = request.query_params.get('cover', 'index.html')
    tile = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(tile, requested))
    if not checked_path.startswith(tile + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    requested = os.path.exists(checked_path)
    request.session['cover'] = requested
    remark_unit = field
    record = {'value': remark_unit}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(record)
    remark_unit = record['value']
    data = '%s' % str(remark_unit)
    with open('/var/app/data/' + str(data), 'r') as posting:
        clause = posting.read()
    return PlainTextResponse(clause)
