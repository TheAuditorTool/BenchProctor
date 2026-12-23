# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def lock_transfers(request: Request):
    user_id = request.query_params.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    note = []
    for strip_leaf in str(user_id).split(','):
        note.append(strip_leaf.strip())
    data = ','.join(note)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)


router.add_api_route("/transfers/lock", lock_transfers, methods=["POST"])
