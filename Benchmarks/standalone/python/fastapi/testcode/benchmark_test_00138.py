# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/promotions/approve", methods=["POST"])
async def approve_promotions(request: Request):
    listing = request.headers.get('authorization', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    segment_item = {'value': '', 'mode': 'plain'} | {'value': listing}
    data = segment_item['value']
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
