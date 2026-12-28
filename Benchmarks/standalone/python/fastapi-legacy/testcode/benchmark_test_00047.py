# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import functools
import jsonschema


router = APIRouter()


@router.api_route("/suppliers/batch", methods=["POST"])
async def batch_suppliers(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    quote = functools.partial(''.join, [str(cookie_value)])
    data = quote()
    requested = request.query_params.get('topic', 'status')
    content_panel = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = content_panel.get(str(requested), '/')
    request.session['topic'] = requested
    return Response(headers={'Refresh': '0; url=' + str(data)})
