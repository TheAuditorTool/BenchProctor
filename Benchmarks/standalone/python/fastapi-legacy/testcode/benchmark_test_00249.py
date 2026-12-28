# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/inspections/reconcile")
async def reconcile_inspections(request: Request):
    requested = request.query_params.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('expand=' + str(requested),))
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = str(raw_body)[:1048576]
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
