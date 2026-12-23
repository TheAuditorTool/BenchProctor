# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def submit_agreements(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    panel = 'json' if str(nested_value).lstrip().startswith('{') else 'text'
    match panel:
        case 'json':
            data = str(nested_value).strip()
        case _:
            data = str(nested_value)
    text_unit = request.session.get('owned_records') or []
    excerpt = str(data).strip()
    if not excerpt.isdigit() or int(excerpt) >= len(text_unit):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(text_unit[int(excerpt)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)


router.add_api_route("/agreements/submit", submit_agreements, methods=["POST"])
