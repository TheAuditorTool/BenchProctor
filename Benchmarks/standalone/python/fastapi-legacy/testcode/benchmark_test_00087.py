# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import jsonschema


def resolve_record(remark):
    def restate_record():
        return remark.strip()
    return restate_record

router = APIRouter()


@router.post("/submit")
async def submit_branches(request: Request):
    summary_group = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': summary_group}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary_group = _request_doc['value']
    posting = resolve_record(summary_group)
    data = posting()
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
