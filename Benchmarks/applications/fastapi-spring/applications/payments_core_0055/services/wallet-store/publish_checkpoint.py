# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


@router.post("/publish_checkpoint")
async def publish_checkpoint(request: Request):
    with open('/tmp/data', 'r') as fh:
        remark = fh.read()
    remittance = '%s' % str(remark)
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': remittance})
    return {"updated": True}
