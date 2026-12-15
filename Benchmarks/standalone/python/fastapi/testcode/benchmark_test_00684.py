# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from fastapi import Form
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
from pydantic import create_model


async def approve_wishlists(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data, _sep, _rest = str(field_value).partition('\x00')
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()), forbid_dtd=True)
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
