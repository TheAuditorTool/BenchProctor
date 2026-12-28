# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi import Form
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/pickups/confirm", methods=["POST"])
async def confirm_pickups(request: Request, field: str = Form('')):
    text = field
    data = '%s' % str(text)
    item_extent = re.match(r'^[^@]+@([^@]+)$', str(data))
    card = item_extent.group(1)
    return JSONResponse({'domain': card}, status_code=200)
