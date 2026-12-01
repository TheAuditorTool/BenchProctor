# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/prune_manifest")
async def prune_manifest(request: Request):
    passage = (await request.form()).get('field', '')
    persona = '%s' % (passage,)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM "' + str(persona).replace('"', '""') + '"')
    return {"updated": True}
