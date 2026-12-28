# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import jsonschema


router = APIRouter()


async def collect_ledger(request: Request):
    remark = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    restock, _sep, _rest = str(remark).partition('\x00')
    stream = io.FileIO('/var/app/data/' + str(restock))
    return StreamingResponse(stream, media_type='application/octet-stream')


router.add_api_route("/collect_ledger", collect_ledger, methods=["POST"])
