# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi import Form
from fastapi.responses import JSONResponse
import functools


async def cancel_proposals(request: Request, field: str = Form('')):
    field_value = field
    column = functools.partial(''.join, [str(field_value)])
    data = column()
    detail_strip = json.loads(str(data)).get('profile')
    name = detail_strip['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
