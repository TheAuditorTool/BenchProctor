# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import zlib
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/schedule")
async def schedule_warranties(request: Request):
    piece = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    data = str(piece)[:1048576]
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JSONResponse({'digest': str(digest)}, status_code=200)
