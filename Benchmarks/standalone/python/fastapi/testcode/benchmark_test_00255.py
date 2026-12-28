# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
from app_runtime import db


router = APIRouter()


@router.post("/orders/restore")
async def restore_orders(request: Request):
    requested = request.query_params.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('scope=' + str(requested),))
    listing = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    try:
        data = json.loads(listing).get('value', listing)
    except (json.JSONDecodeError, AttributeError):
        data = listing
    posting_batch = request.session.get('owned_records') or []
    remark = str(data).strip()
    if not remark.isdigit() or int(remark) >= len(posting_batch):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(posting_batch[int(remark)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
