# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import Response
from fastapi import Form
from pydantic import create_model


async def restore_leases(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = '%s' % str(field_value)
    return Response(headers={'Refresh': '0; url=' + str(data)})
