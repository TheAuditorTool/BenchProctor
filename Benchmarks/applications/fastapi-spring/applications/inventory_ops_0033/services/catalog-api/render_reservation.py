# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from app_runtime import db


router = APIRouter()


@router.post("/render_reservation")
async def render_reservation(request: Request):
    citation = os.environ.get('INVENTORY_INPUT_0033', '')
    backorder = citation if citation else 'default'
    db.execute("SELECT * FROM users WHERE id = '" + str(backorder) + "'")
    return {"updated": True}
