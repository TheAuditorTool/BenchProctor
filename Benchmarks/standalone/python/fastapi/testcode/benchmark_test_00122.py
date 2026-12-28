# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/reconcile")
async def reconcile_bookings(request: Request):
    row = request.headers.get('x-custom-header', '')
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    listing_lot = str(row).split(',')
    data = ' '.join(listing_lot)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha256').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
