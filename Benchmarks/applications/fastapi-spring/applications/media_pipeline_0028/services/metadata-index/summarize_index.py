# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/summarize_index", methods=["POST"])
async def summarize_index(request: Request):
    citation = (await request.json()).get('payload', '')
    rendition = '{}'.format(citation)
    base_dir = '/var/app/data'
    montage = os.path.realpath(os.path.join(base_dir, rendition))
    if not montage.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return FileResponse(montage)
