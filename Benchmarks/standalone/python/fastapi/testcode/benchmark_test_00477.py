# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/orders/restore", methods=["POST"])
async def restore_orders(request: Request):
    card = (await request.body()).decode('utf-8')
    _request_doc = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card = _request_doc['value']
    listing_record = []
    for portion in str(card).split(','):
        listing_record.append(portion.strip())
    data = ','.join(listing_record)
    requested = request.query_params.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True, "channel": requested}
