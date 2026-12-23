# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/verify_roster", methods=["POST"])
async def verify_roster(request: Request):
    headline = (await request.body()).decode('utf-8')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    blurb = ' '.join(str(headline).split())
    documents = [doc for doc in yaml.load_all(str(blurb), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
