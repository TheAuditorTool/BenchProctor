# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/pause")
async def pause_pledges(request: Request):
    sheet = request.headers.get('x-forwarded-for', '')
    caption_tile = {'value': '', 'mode': 'plain'} | {'value': sheet}
    data = caption_tile['value']
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
