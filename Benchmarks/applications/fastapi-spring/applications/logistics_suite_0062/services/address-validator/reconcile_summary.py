# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def reconcile_summary(request: Request):
    tagline = request.headers.get('host', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    parcel = str(tagline)[:1048576]
    documents = [doc for doc in yaml.load_all(str(parcel), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.add_api_route("/reconcile_summary", reconcile_summary, methods=["POST"])
