# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


async def restore_enrollments(request: Request):
    paragraph = request.query_params.get('id', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    settle_line = lambda detail_row: detail_row.strip()
    data = settle_line(paragraph)
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
