# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def enrich_index(request: Request):
    memo = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    rendition = '{}'.format(memo)
    parsed = yaml.safe_load(rendition)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/enrich_index")(enrich_index)
