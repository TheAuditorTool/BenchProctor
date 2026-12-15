# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from fastapi.responses import HTMLResponse
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def rank_proposals(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    data = RequestPayload(xml_value).value
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(processed), quote=True) + '">'
    return HTMLResponse(page)


router.add_api_route("/proposals/rank", rank_proposals, methods=["POST"])
