# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
from fastapi.responses import JSONResponse
from pydantic import create_model


async def reserve_leads(request: Request):
    outline = request.headers.get('x-forwarded-host', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data = '{}'.format(outline)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
