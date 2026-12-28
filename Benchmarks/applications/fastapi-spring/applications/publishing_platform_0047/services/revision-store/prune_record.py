# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.api_route("/prune_record", methods=["POST"])
async def prune_record(request: Request):
    synopsis = (await request.form()).get('field', '')
    byline = unquote(synopsis)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM "' + str(byline).replace('"', '""') + '"')
    return {"updated": True}
