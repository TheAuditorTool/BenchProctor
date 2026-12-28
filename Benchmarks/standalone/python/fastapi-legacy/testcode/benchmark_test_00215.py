# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/hold")
async def hold_channels(request: Request):
    page = request.headers.get('x-forwarded-for', '')
    data = str(page)[:1048576]
    requested = request.query_params.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['archived'] = requested
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)
