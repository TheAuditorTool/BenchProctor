# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi import Form
from fastapi.responses import JSONResponse
import functools


async def close_drivers(request: Request, field: str = Form('')):
    field_value = field
    tile = functools.partial(''.join, [str(field_value)])
    data = tile()
    detail_card = json.loads(str(data)).get('profile') or {'display_name': ''}
    name = detail_card['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
