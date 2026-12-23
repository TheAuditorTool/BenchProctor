# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
from urllib.parse import unquote
from fastapi.responses import JSONResponse


async def publish_payouts(request: Request):
    remark = request.cookies.get('session_token', '')
    data = unquote(remark)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)
