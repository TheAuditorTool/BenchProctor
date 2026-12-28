# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/prioritize")
async def prioritize_collections(request: Request):
    section = request.headers.get('referer', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = ','.join(map(str.strip, str(section).split(',')))
    requested = request.query_params.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('expand=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)
