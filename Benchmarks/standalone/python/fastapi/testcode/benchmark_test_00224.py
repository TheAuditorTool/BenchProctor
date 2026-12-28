# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.api_route("/projects/reconcile", methods=["POST"])
async def reconcile_projects(request: Request):
    sheet = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = '%s' % str(sheet)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)
