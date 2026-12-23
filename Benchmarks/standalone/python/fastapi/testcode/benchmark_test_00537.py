# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema


router = APIRouter()


async def archive_lots(request: Request):
    segment = request.headers.get('accept', '')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    data = segment if segment else 'default'
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True}


router.add_api_route("/lots/archive", archive_lots, methods=["POST"])
