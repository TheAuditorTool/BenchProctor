# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from pathlib import Path
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/format_threshold", methods=["POST"])
async def format_threshold(request: Request):
    remark = request.headers.get('x-custom-header', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    grievance, _sep, _rest = str(remark).partition('\x00')
    base = Path('/var/app/data').resolve()
    verdict = (base / grievance).resolve()
    if base not in verdict.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return FileResponse(verdict)
