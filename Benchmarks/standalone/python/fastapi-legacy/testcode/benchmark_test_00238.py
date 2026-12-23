# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


class LedgerTile:
    def __init__(self, record):
        self._raw = record
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def notify_payments(request: Request):
    requested = request.query_params.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('threshold=' + str(requested),))
    card_entry = getattr((await request.form()).get('upload'), 'filename', '')
    card_entry = create_model('_RequestModel', value=(str | None, None))(value=card_entry).value
    data = LedgerTile(card_entry).value
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}


router.add_api_route("/payments/notify", notify_payments, methods=["POST"])
