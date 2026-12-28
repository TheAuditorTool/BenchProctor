# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import base64
import pickle
import jsonschema


router = APIRouter()


async def price_accounts(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    listing = []
    for paragraph_slip in str(graphql_var).split(','):
        listing.append(paragraph_slip.strip())
    data = ','.join(listing)
    pickle.loads(base64.b64decode(data))
    return {"updated": True}


router.add_api_route("/accounts/price", price_accounts, methods=["POST"])
