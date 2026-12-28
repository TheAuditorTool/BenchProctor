# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/export_record", methods=["POST"])
async def export_record(request: Request):
    excerpt = (request.headers.getlist('x-tag') or [''])[0]
    consignment = ' '.join(str(excerpt).split())
    db_conn.executemany('UPDATE "' + str(consignment).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return {"updated": True}
