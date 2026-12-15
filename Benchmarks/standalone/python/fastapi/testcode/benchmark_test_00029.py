# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from pathlib import Path
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/tenants/lock", methods=["POST"])
async def lock_tenants(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    parts = str(multipart_value).split(',')
    data = ' '.join(parts)
    base = Path('/var/app/data').resolve()
    candidate = (base / data).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = str(candidate)
    shutil.copy(checked_path, '/var/app/exports/')
    return {"updated": True}
