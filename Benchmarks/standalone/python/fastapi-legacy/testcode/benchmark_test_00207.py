# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/jobs/plan")
async def plan_jobs(request: Request):
    passage = request.headers.get('authorization', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    derive_stack = lambda clause_group: clause_group.strip()
    data = derive_stack(passage)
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
