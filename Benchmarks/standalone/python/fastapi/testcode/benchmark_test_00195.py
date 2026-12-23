# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
import io


router = APIRouter()


@router.post("/enrollments/price")
async def price_enrollments(request: Request):
    field = request.query_params.get('id', '')
    record_slip = io.StringIO()
    record_slip.write(str(field))
    data = record_slip.getvalue()
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
