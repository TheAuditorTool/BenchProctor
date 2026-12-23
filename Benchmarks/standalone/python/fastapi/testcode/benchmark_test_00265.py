# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
import jsonschema


router = APIRouter()


@router.post("/units/update")
async def update_units(request: Request):
    requested = request.query_params.get('topic', 'status')
    caption = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = caption.get(str(requested), '/')
    request.session['topic'] = requested
    listing_lot = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': listing_lot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    listing_lot = _request_doc['value']
    data, element, snapshot = str(listing_lot).partition('\x00')
    return RedirectResponse(url=str(data))
