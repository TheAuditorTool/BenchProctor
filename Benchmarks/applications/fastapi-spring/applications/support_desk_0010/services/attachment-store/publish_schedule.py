# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/publish_schedule", methods=["POST"])
async def publish_schedule(request: Request):
    snippet = request.headers.get('host', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    inquiry = '{}'.format(snippet)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, inquiry))
    if not full_path.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    grievance = full_path
    shutil.copy(grievance, '/var/app/exports/')
    return {"updated": True}
