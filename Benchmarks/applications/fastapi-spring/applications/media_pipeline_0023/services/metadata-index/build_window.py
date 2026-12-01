# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db


router = APIRouter()


@router.post("/build_window")
async def build_window(request: Request):
    quotation = request.query_params.get('id', '')
    db.execute('SELECT * FROM "' + str(quotation).replace('"', '""') + '"')
    return {"updated": True}
