# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.post("/partners/plan")
async def plan_partners(request: Request):
    field = ((await request.form()).getlist('tags') or [''])[0]
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    parts = []
    for record_block in str(field).split(','):
        parts.append(record_block.strip())
    data = ','.join(parts)
    db_conn.execute('SELECT * FROM "' + str(data).replace('"', '""') + '"')
    return {"updated": True}
