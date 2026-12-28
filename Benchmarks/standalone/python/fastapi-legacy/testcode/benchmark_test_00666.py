# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


@router.post("/visits/reschedule")
async def reschedule_visits(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = '{}'.format(graphql_var)
    phrase_batch = yaml.safe_load(data)
    return JSONResponse({'parsed': str(phrase_batch)}, status_code=200)
