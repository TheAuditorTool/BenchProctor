# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
import contextvars


lineup_batch: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.api_route("/grants/finalize", methods=["POST"])
async def finalize_grants(request: Request):
    item = request.headers.get('authorization', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    lineup_batch.set(item)
    data = lineup_batch.get()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return {"updated": True}
