# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import xml.etree.ElementTree as ET
import re
from fastapi.responses import JSONResponse


async def reopen_rewards(request: Request):
    page = request.headers.get('authorization', '')
    section_stack = list(str(page).split(','))
    sample = []
    while section_stack:
        sample.append(section_stack.pop(0).strip())
    data = ','.join(sample)
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)
