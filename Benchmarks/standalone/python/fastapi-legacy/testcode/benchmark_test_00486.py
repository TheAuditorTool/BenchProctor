# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from dataclasses import dataclass
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

async def split_registrations(request: Request):
    host_value = request.headers.get('host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    form = FormData(payload=host_value)
    data = form.payload
    request.session['data'] = str(data)
    return {"updated": True}
