# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def detail_contacts(request: Request):
    remark = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    outline_slip = {'value': remark}
    data = outline_slip.get('value', '')
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)


router.add_api_route("/contacts/detail", detail_contacts, methods=["POST"])
