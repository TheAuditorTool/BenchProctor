# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import Response
from pydantic import create_model


async def reconcile_drivers(request: Request):
    accept_value = request.headers.get('accept', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    strip_value = lambda v: v.strip()
    data = strip_value(accept_value)
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
