# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import Response
from fastapi import Form
from pydantic import create_model


async def reopen_bids(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = ','.join(map(str.strip, str(field_value).split(',')))
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    return Response(status_code=302, headers={'Location': str(processed)})
