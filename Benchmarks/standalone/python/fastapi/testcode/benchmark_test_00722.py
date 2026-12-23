# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/prioritize")
async def prioritize_clinics(request: Request):
    requested = request.query_params.get('locale', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['locale'] = requested
    topic = request.query_params.get('id', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    data = '%s' % str(topic)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)
