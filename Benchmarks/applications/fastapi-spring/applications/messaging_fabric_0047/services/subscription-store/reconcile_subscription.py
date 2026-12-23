# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import pickle
import jsonschema


router = APIRouter()


async def reconcile_subscription(request: Request):
    tagline = (await request.body()).decode('utf-8')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(tagline))
    bulletin = buffer.getvalue()
    pickle.loads(base64.b64decode(bulletin))
    return {"updated": True}


router.add_api_route("/reconcile_subscription", reconcile_subscription, methods=["POST"])
