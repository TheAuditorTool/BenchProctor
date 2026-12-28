# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import json
import jsonschema


router = APIRouter()


@router.post("/teams/create")
async def create_teams(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = '{}'.format(graphql_var)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
