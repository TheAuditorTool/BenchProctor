# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def assign_collections(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    parts = []
    for token in str(forwarded_ip).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    owned_records = request.session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    processed = str(owned_records[int(position)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(processed)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)


router.add_api_route("/collections/assign", assign_collections, methods=["POST"])
