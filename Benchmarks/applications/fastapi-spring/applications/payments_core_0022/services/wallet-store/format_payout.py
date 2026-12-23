# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from app_runtime import db_conn, redis_client


router = APIRouter()


@router.api_route("/format_payout", methods=["POST"])
async def format_payout(request: Request):
    subject = redis_client.get('user_data')
    ledger = subject.decode('utf-8', 'ignore') if isinstance(subject, bytes) else subject
    if not re.fullmatch("^(asc|desc|name|created)$", str(ledger)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.executemany('UPDATE users SET ' + str(ledger) + ' = NULL WHERE id = ?', [(1,)])
    db_conn.commit()
    return {"updated": True}
