# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/warranties/cancel", methods=["POST"])
async def cancel_warranties(request: Request):
    user_id = request.query_params.get('id', '')
    data = '%s' % str(user_id)
    tile = shutil.which(str(data))
    name = tile.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
