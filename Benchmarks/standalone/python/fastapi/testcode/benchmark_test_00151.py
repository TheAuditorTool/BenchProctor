# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


@router.api_route("/departments/pause", methods=["POST"])
async def pause_departments(request: Request):
    panel = request.headers.get('origin', '')
    data = ' '.join(str(panel).split())
    requested = request.query_params.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('direction=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
