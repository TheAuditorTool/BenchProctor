# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/installments/reopen", methods=["POST"])
async def reopen_installments(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    kind = 'json' if str(nested_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(nested_value).strip()
        case _:
            data = str(nested_value)
    owned_records = request.session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    processed = str(owned_records[int(position)])
    ids = [item.strip() for item in str(processed).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
