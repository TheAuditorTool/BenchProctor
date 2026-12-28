# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/credits/summarize", methods=["POST"])
async def summarize_credits(request: Request):
    paragraph = (await request.body()).decode('utf-8')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    data = RequestPayload(paragraph).value
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
