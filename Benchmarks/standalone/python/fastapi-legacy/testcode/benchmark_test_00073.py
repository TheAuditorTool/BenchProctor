# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import jsonschema


router = APIRouter()


@router.api_route("/carts/detail", methods=["POST"])
async def detail_carts(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    data = str(cookie_value).replace('\x00', '')
    phrase = str(data)
    if phrase[:1] in ('=', '+', '-', '@', '\t', '\r'):
        phrase = "'" + phrase
    return Response(content='name,status\r\n"' + phrase.replace('"', '""') + '",active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
