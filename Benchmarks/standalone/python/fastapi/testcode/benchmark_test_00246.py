# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import Response
from pydantic import BaseModel
from pydantic import create_model


class UserInput(BaseModel):
    payload: str = ''

async def hold_enrollments(request: Request, req: UserInput):
    json_value = req.payload
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data, _sep, _rest = str(json_value).partition('\x00')
    return Response(status_code=302, headers={'Location': str(data)})
