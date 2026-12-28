# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/channels/duplicate")
async def duplicate_channels(request: Request):
    phrase = ((await request.form()).getlist('tags') or [''])[0]
    data = ' '.join(str(phrase).split())
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)
