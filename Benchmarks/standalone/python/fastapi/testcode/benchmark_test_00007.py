# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
import json
import jsonschema


router = APIRouter()


@router.api_route("/jobs/extend", methods=["POST"])
async def extend_jobs(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    _coerced = 'true' if str(graphql_var).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    timeit.timeit(stmt=str(processed), number=1)
    return {"updated": True}
