# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import Response
import jsonschema


async def unlock_credits(request: Request):
    notice = request.headers.get('host', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    data = '%s' % (notice,)
    remark_batch = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = remark_batch.get(str(data), '/')
    return Response(status_code=302, headers={'Location': str(data)})
