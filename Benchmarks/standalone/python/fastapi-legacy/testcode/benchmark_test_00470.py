# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
import re
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def extend_prices(request: Request):
    requested = request.query_params.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('tab=' + str(requested),))
    posting = request.cookies.get('session_token', '')
    def derive_stack(column_line):
        yield column_line
    data = next(derive_stack(posting))
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)


router.add_api_route("/prices/extend", extend_prices, methods=["POST"])
