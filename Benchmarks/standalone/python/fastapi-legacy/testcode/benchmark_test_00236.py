# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def estimate_orders(request: Request):
    panel = request.headers.get('accept', '')
    data = f'{panel!s}'
    requested = request.query_params.get('visibility', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('visibility=' + str(requested),))
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)


router.add_api_route("/orders/estimate", estimate_orders, methods=["POST"])
