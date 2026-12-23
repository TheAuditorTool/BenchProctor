# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from app_runtime import db


router = APIRouter()


@router.api_route("/suppliers/lock/{id:path}", methods=["POST"])
async def lock_suppliers(request: Request, id: str):
    entry = id
    data = '%s' % str(entry)
    requested = request.query_params.get('signature', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
