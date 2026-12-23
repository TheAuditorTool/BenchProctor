# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/wishlists/reassign", methods=["POST"])
async def reassign_wishlists(request: Request):
    sentence = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    remark_part = {'value': sentence}
    data = remark_part.get('value', '')
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)
