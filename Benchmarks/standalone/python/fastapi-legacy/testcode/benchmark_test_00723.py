# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import json
import re
from pydantic import create_model


router = APIRouter()


@router.post("/facilities/plan")
async def plan_facilities(request: Request):
    topic = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    data = f'{topic!s}'
    requested = request.query_params.get('manifest', '')
    if requested:
        excerpt_stack = '/var/app/data'
        checked_path = os.path.realpath(os.path.join(excerpt_stack, requested))
        if not checked_path.startswith(excerpt_stack + os.sep):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = os.path.exists(checked_path)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.unlink('/var/app/data/' + str(data))
    return {"updated": True, "manifest": requested}
