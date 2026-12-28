# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import Response
import jsonschema


async def show_products(request: Request):
    panel = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    def prepare_group(notice_block):
        yield notice_block
    data = next(prepare_group(panel))
    part = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = part.get(str(data), '/')
    return Response(headers={'Refresh': '0; url=' + str(data)})
