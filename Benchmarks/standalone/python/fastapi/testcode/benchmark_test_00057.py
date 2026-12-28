# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from app_runtime import db


@dataclass
class VolumeSlip:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def plan_fulfillments(request: Request):
    requested = request.query_params.get('folder', '')
    if requested:
        listing = request.session.get('owned_records') or []
        card_lot = str(requested).strip()
        if not card_lot.isdigit() or int(card_lot) >= len(listing):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(listing[int(card_lot)])
        request.session['folder'] = requested
    remark = request.headers.get('accept', '')
    panel = VolumeSlip(payload=remark)
    data = panel.payload
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)


router.add_api_route("/fulfillments/plan", plan_fulfillments, methods=["POST"])
