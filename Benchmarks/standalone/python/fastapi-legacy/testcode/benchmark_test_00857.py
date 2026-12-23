# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def archive_lots(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    row = 'json' if str(nested_value).lstrip().startswith('{') else 'text'
    match row:
        case 'json':
            data = str(nested_value).strip()
        case _:
            data = str(nested_value)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)


router.add_api_route("/lots/archive", archive_lots, methods=["POST"])
