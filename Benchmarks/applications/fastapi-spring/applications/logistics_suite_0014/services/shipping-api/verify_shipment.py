# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


async def verify_shipment(request: Request):
    transcript = (await request.body()).decode('utf-8')
    parcel = str(transcript).replace('\x00', '')
    db_conn.executemany("UPDATE users SET bio = '" + str(parcel) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}


router.add_api_route("/verify_shipment", verify_shipment, methods=["POST"])
