# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/rotate_threshold/{id:path}")
async def rotate_threshold(request: Request, id: str):
    tagline = request.path_params.get('id', '')
    parts = str(tagline).split(',')
    byline = ' '.join(parts)
    try:
        byline = int(byline)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(byline) + "'")
    return {"updated": True}
