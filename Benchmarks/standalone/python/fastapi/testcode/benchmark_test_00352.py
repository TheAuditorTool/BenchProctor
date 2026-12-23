# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi import Form
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import re
import jsonschema


router = APIRouter()


async def assign_leases(request: Request, field: str = Form('')):
    requested = request.query_params.get('cover', 'index.html')
    tile = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(tile, requested))
    if not checked_path.startswith(tile + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    requested = os.path.exists(checked_path)
    request.session['cover'] = requested
    item_panel = field
    record = {'value': item_panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(record)
    item_panel = record['value']
    data = '%s' % str(item_panel)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/data/' + str(data), 'r') as paragraph:
        entry = paragraph.read()
    return PlainTextResponse(entry)


router.add_api_route("/leases/assign", assign_leases, methods=["POST"])
