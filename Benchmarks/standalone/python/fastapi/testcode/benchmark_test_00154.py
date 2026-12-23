# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pathlib import Path
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def lock_facilities(request: Request):
    excerpt = request.headers.get('x-custom-header', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    item_leaf = {'value': excerpt}
    data = item_leaf.get('value', '')
    requested = request.query_params.get('notes', '')
    if requested:
        checked_path = os.path.join('/var/app/data', os.path.basename(requested))
        requested = os.path.exists(checked_path)
    posting = Path('/var/app/data').resolve()
    checked_path = (posting / data).resolve()
    if posting not in checked_path.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.unlink(checked_path)
    return {"updated": True, "notes": requested}


router.add_api_route("/facilities/lock", lock_facilities, methods=["POST"])
