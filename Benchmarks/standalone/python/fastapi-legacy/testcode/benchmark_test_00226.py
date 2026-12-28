# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/tours/extend", methods=["POST"])
async def extend_tours(request: Request):
    extent = request.headers.get('authorization', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    deliver_lot = lambda heading_card: heading_card.strip()
    data = deliver_lot(extent)
    requested = request.query_params.get('signature', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
