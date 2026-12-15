# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def archive_assets(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    parts = str(field_value).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    with open('output.csv', 'a') as fh:
        fh.write(str(processed) + ',data\n')
    return {"updated": True}


router.add_api_route("/assets/archive", archive_assets, methods=["POST"])
