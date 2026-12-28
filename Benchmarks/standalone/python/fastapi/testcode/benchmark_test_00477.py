# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/tours/settle", methods=["POST"])
async def settle_tours(request: Request):
    tile = getattr((await request.form()).get('upload'), 'filename', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    parts = str(tile).split(',')
    data = ' '.join(parts)
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(data, 1)])
    db_conn.commit()
    return {"updated": True}
