# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/segments/reconcile/{id:path}", methods=["POST"])
async def reconcile_segments(request: Request, id: str):
    tile = id
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    sheet_panel = {'value': tile}
    data = sheet_panel.get('value', '')
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
