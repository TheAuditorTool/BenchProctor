# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/merge_record")
async def merge_record(request: Request):
    headline = (await request.body()).decode('utf-8')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    bulletin = f'{headline!s}'
    documents = [doc for doc in yaml.safe_load_all(str(bulletin))]
    return JSONResponse({'documents': len(documents)}, status_code=200)
