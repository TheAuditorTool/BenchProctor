# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import Response
from pydantic import BaseModel
from pydantic import create_model


class UserInput(BaseModel):
    payload: str = ''

async def extend_carts(request: Request, req: UserInput):
    json_value = req.payload
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    options = {'value': '', 'mode': 'plain'} | {'value': json_value}
    data = options['value']
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
