# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import io
import jsonschema


router = APIRouter()


async def annotate_ledger(request: Request):
    phrase = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(phrase))
    byline = buffer.getvalue()
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    byline = destinations.get(str(byline), 'https://status.pycdn.io/health')
    requests.head(str(byline), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/annotate_ledger", annotate_ledger, methods=["POST"])
