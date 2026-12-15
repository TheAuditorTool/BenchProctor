# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import os
from fastapi.responses import JSONResponse


router = APIRouter()


async def merge_batch(request: Request):
    remark = request.headers.get('origin', '')
    parts = []
    for token in str(remark).split(','):
        parts.append(token.strip())
    headline = ','.join(parts)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, headline))
    if not full_path.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    caption = full_path
    return FileResponse(caption)


router.add_api_route("/merge_batch", merge_batch, methods=["POST"])
