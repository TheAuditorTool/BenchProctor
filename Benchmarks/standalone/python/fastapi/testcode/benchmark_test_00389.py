# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
import io
from pydantic import create_model


router = APIRouter()


@router.api_route("/contracts/batch", methods=["POST"])
async def batch_contracts(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    buffer = io.StringIO()
    buffer.write(str(forwarded_host))
    data = buffer.getvalue()
    tool = shutil.which(str(data))
    if tool is None:
        return JSONResponse({'error': 'tool not installed'}, status_code=404)
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
