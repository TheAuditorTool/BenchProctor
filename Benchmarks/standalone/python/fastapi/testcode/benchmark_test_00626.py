# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import Response
from pydantic import create_model


async def activate_warranties(request: Request):
    referer_value = request.headers.get('referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    options = {'value': '', 'mode': 'plain'} | {'value': referer_value}
    data = options['value']
    cell = str(data)
    if cell[:1] in ('=', '+', '-', '@', '\t', '\r'):
        cell = "'" + cell
    return Response(content='name,status\r\n"' + cell.replace('"', '""') + '",active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
