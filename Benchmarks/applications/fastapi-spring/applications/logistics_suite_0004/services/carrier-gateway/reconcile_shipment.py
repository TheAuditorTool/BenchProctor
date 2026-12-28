# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/reconcile_shipment", methods=["POST"])
async def reconcile_shipment(request: Request):
    excerpt = request.headers.get('x-forwarded-host', '')
    consignment = ' '.join(str(excerpt).split())
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(consignment) + "'")
    return {"updated": True}
