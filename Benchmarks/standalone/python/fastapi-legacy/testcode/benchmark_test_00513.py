# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import xml.etree.ElementTree as ET
import re
from fastapi.responses import JSONResponse
from app_runtime import db


async def extend_surveys(request: Request):
    requested = request.query_params.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('tab=' + str(requested),))
    detail = request.cookies.get('session_token', '')
    def present_tile(page_slip):
        yield page_slip
    data = next(present_tile(detail))
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)
