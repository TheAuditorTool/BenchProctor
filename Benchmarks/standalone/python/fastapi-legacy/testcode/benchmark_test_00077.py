# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
import jsonschema


async def show_prices(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    if graphql_var:
        data = graphql_var
    else:
        data = ''
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True}
