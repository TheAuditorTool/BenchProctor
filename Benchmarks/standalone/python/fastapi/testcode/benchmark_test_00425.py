# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
from app_runtime import db


router = APIRouter()


async def assign_guests(request: Request):
    requested = request.query_params.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('scope=' + str(requested),))
    remark = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    try:
        data = json.loads(remark).get('value', remark)
    except (json.JSONDecodeError, AttributeError):
        data = remark
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)


router.add_api_route("/guests/assign", assign_guests, methods=["POST"])
