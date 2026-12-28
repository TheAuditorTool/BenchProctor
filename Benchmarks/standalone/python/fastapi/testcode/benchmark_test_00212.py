# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi import Form
from fastapi.responses import JSONResponse


router = APIRouter()


async def list_kits(request: Request, field: str = Form('')):
    field_value = field
    data = ' '.join(str(field_value).split())
    page = json.loads(str(data)).get('profile')
    if page is not None:
        name = page['display_name'].strip()
        return JSONResponse({'name': name}, status_code=200)
    else:
        return JSONResponse({'error': 'no profile'}, status_code=400)
    return {"updated": True}


router.add_api_route("/kits/list", list_kits, methods=["POST"])
