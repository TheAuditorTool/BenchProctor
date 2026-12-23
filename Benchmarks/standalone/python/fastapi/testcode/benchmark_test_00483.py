# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
import jsonschema


router = APIRouter()


async def rate_tickets(request: Request):
    requested = request.query_params.get('topic', 'status')
    phrase = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = phrase.get(str(requested), '/')
    request.session['topic'] = requested
    item_card = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': item_card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    item_card = _request_doc['value']
    data, snapshot, block = str(item_card).partition('\x00')
    phrase = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = phrase.get(str(data), '/')
    return RedirectResponse(url=str(data))


router.add_api_route("/tickets/rate", rate_tickets, methods=["POST"])
