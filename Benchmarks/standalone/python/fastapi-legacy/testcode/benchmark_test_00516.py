# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import re
from fastapi.responses import JSONResponse


router = APIRouter()


async def tally_stores(request: Request):
    requested = request.query_params.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['expand'] = requested
    note = ((await request.form()).getlist('tags') or [''])[0]
    if note:
        data = note
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)


router.add_api_route("/stores/tally", tally_stores, methods=["POST"])
