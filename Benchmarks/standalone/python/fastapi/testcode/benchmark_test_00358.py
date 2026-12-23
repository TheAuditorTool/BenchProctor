# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import xml.etree.ElementTree as ET
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


async def restore_purchases(request: Request):
    requested = request.query_params.get('locale', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['locale'] = requested
    card = request.query_params.get('id', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    data = '%s' % str(card)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)
