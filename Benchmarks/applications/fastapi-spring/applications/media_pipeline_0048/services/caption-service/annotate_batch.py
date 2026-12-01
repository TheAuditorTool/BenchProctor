# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/annotate_batch/{id}")
async def annotate_batch(request: Request, id: str):
    subject = request.path_params.get('id', '')
    rendition = '%s' % str(subject)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ?', (rendition,))
    return {"updated": True}
