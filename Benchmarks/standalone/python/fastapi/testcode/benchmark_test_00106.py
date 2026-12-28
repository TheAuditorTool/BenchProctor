# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/seasons/notify", methods=["POST"])
async def notify_seasons(request: Request):
    tile = request.headers.get('x-forwarded-host', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    data = '%s' % str(tile)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)
