# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import requests
import functools
from pydantic import create_model


async def transfer_leads(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    assemble = functools.partial(''.join, [str(header_value)])
    data = assemble()
    requests.get(str(data), allow_redirects=False)
    return {"updated": True}
