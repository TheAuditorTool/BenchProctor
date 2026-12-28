# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


async def rate_guests(request: Request):
    sample = request.headers.get('x-forwarded-host', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    data = '{}'.format(sample)
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
