# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.api_route("/orders/finalize", methods=["POST"])
async def finalize_orders(request: Request):
    user_id = request.query_params.get('id', '')
    data = re.fullmatch(r'(.*)', str(user_id), re.DOTALL).group(1)
    tool = shutil.which(str(data)) or ''
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
