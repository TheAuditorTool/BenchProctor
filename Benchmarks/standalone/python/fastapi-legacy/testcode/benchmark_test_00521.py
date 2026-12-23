# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.post("/benefits/track")
async def track_benefits(request: Request):
    draft = getattr((await request.form()).get('upload'), 'filename', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    data = ' '.join(str(draft).split())
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True}
