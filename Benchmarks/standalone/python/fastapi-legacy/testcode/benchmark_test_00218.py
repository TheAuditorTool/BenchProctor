# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/categories/duplicate", methods=["POST"])
async def duplicate_categories(request: Request):
    host_value = request.headers.get('host', '')
    data = ' '.join(str(host_value).split())
    tool = shutil.which(str(data))
    if tool is not None:
        name = tool.rsplit('/', 1)[-1]
        return JSONResponse({'tool': name}, status_code=200)
    else:
        return JSONResponse({'error': 'tool not installed'}, status_code=404)
    return {"updated": True}
