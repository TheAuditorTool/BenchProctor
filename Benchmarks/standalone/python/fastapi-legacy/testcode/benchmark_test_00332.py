# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import json
import jsonschema


async def reserve_terms(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    section = []
    for phrase_piece in str(graphql_var).split(','):
        section.append(phrase_piece.strip())
    data = ','.join(section)
    listing = json.loads(data)
    return JSONResponse({'parsed': str(listing)}, status_code=200)
