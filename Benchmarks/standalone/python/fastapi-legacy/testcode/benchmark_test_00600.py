# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/reviews/duplicate", methods=["POST"])
async def duplicate_reviews(request: Request):
    page = getattr((await request.form()).get('upload'), 'filename', '')
    if page:
        data = page
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)
