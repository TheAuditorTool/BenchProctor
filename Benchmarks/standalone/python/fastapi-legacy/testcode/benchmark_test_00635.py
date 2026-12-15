# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import json


router = APIRouter()


@router.api_route("/promotions/pause", methods=["POST"])
async def pause_promotions(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = ','.join(map(str.strip, str(nested_value).split(',')))
    return FileResponse('/var/app/data/' + str(data))
