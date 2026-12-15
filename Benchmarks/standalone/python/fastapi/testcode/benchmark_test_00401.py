# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import SHA256
from Crypto.Hash import HMAC
import os
from fastapi.responses import JSONResponse
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def publish_addresses(request: Request, id: str):
    path_value = id
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    data = RequestPayload(path_value).value
    digest = HMAC.new(os.environ['DIGEST_KEY'].encode(), msg=str(data).encode(), digestmod=SHA256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/addresses/publish/{id:path}", publish_addresses, methods=["POST"])
