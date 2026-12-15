# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def rate_assets(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    parts = str(cookie_value).split(',')
    data = ' '.join(parts)
    owned_records = request.session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    processed = str(owned_records[int(position)])
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(processed),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)


router.add_api_route("/assets/rate", rate_assets, methods=["POST"])
