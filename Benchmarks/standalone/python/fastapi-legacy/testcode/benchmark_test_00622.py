# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from pathlib import Path
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/donations/update", methods=["POST"])
async def update_donations(request: Request):
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['sort'] = requested
    remark = (await request.body()).decode('utf-8')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    posting_stack = {'value': remark}
    data = posting_stack.get('value', '')
    fragment = Path('/var/app/data').resolve()
    checked_path = (fragment / data).resolve()
    if fragment not in checked_path.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    shutil.copy(checked_path, '/var/app/exports/')
    return {"updated": True}
