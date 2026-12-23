# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
from fastapi.responses import JSONResponse
from pydantic import create_model


async def finalize_drivers(request: Request):
    user_id = request.query_params.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    note = []
    for caption_extent in str(user_id).split(','):
        note.append(caption_extent.strip())
    data = ','.join(note)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)
