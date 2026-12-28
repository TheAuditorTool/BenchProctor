# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


router = APIRouter()


async def normalize_record(request: Request):
    remark = request.headers.get('referer', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    restock = '%s' % (remark,)
    requests.get(str(restock), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/normalize_record", normalize_record, methods=["POST"])
