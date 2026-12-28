# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/warehouses/merge/{id:path}", methods=["POST"])
async def merge_warehouses(request: Request, id: str):
    content_stack = id
    data = str(content_stack)[:1048576]
    entry_batch = {'config.json', 'index.html', 'readme.md'}
    if data not in entry_batch:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + data
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return {"updated": True}
