# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db_conn


router = APIRouter()


async def render_profile(request: Request, id: str):
    subject = request.path_params.get('id', '')
    try:
        _coerced = int(subject)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    addendum = _coerced
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id = ' + str(addendum), [()])
    db_conn.commit()
    return {"updated": True}


router.add_api_route("/render_profile/{id:path}", render_profile, methods=["POST"])
