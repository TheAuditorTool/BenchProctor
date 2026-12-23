# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import jsonschema


router = APIRouter()


@router.post("/agreements/confirm")
async def confirm_agreements(request: Request):
    requested = request.query_params.get('section', 'catalog')
    element = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = element.get(str(requested), '/')
    request.session['section'] = requested
    fragment_leaf = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': fragment_leaf}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment_leaf = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': fragment_leaf}
    data = options['value']
    return Response(headers={'Refresh': '0; url=' + str(data)})
