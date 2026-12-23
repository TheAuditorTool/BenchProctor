# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import os
import json


router = APIRouter()


async def finalize_accounts(request: Request):
    tile = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    kind = 'json' if str(tile).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(tile).strip()
        case _:
            data = str(tile)
    checked_path = os.path.normpath(data)
    return FileResponse('/var/app/data/' + str(checked_path))


router.add_api_route("/accounts/finalize", finalize_accounts, methods=["POST"])
