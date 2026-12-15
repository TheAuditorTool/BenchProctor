# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from fastapi import Form
from pydantic import create_model


router = APIRouter()


@router.post("/categories/estimate")
async def estimate_categories(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = '%s' % (field_value,)
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    return Response(headers={'Refresh': '0; url=' + str(processed)})
