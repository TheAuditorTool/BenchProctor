# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import Response
import jsonschema


async def confirm_coupons(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data, _sep, _rest = str(multipart_value).partition('\x00')
    return Response(status_code=302, headers={'Location': str(data)})
