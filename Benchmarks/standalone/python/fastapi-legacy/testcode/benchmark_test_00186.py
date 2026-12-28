# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import zlib
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def confirm_forecasts(request: Request):
    content = request.headers.get('user-agent', '')
    _request_doc = {'value': content}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    content = _request_doc['value']
    data = f'{content!s}'
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/forecasts/confirm", confirm_forecasts, methods=["POST"])
