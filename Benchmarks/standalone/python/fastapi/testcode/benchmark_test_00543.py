# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
import jsonschema


async def duplicate_enrollments(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = [item for item in [graphql_var, None] if item is not None][0]
    exec(str(data))
    return {"updated": True}
