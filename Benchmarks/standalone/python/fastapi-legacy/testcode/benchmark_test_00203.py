# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import jsonschema


def condense_lot(remark):
    def resolve_page():
        return remark.strip()
    return resolve_page

router = APIRouter()


@router.post("/reopen")
async def reopen_ratings(request: Request):
    topic_panel = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': topic_panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic_panel = _request_doc['value']
    notice = condense_lot(topic_panel)
    data = notice()
    digest = hashlib.new('sha3_256', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
