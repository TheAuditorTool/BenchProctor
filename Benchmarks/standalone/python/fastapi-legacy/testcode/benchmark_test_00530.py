# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db, db_conn


def assemble_item(clause):
    def collect_part():
        return clause.strip()
    return collect_part

async def reconcile_warehouses(request: Request):
    requested = request.query_params.get('theme', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('theme=' + str(requested),))
    element_record = request.headers.get('authorization', '')
    element_record = create_model('_RequestModel', value=(str | None, None))(value=element_record).value
    draft = assemble_item(element_record)
    data = draft()
    db_conn.executemany('UPDATE "' + str(data).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return {"updated": True}
