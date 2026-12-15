# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/archive_ledger", methods=["POST"])
async def archive_ledger(request: Request):
    subtitle = request.headers.get('authorization', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    def normalize(value):
        return value.strip()
    handshake = normalize(subtitle)
    db_conn.execute('SELECT * FROM "' + str(handshake).replace('"', '""') + '"')
    return {"updated": True}
