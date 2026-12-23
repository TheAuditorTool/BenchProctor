# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from app_runtime import db_conn


router = APIRouter()


@router.post("/collect_window")
async def collect_window(request: Request):
    memo = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    verdict = memo if memo else 'default'
    db_conn.executemany('UPDATE "' + str(verdict).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return {"updated": True}
