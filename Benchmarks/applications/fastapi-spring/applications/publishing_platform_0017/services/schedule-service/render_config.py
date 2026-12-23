# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/render_config", methods=["POST"])
async def render_config(request: Request):
    summary = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    addendum = f'{summary!s}'
    documents = [doc for doc in yaml.load_all(str(addendum), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
