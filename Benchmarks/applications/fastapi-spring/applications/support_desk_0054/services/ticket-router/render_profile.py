# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import base64
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.api_route("/render_profile", methods=["POST"])
async def render_profile(request: Request):
    footnote = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    if footnote:
        inquiry = footnote
    else:
        inquiry = ''
    try:
        _coerced = int(inquiry)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    grievance = _coerced
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = ' + str(grievance)))
    return JSONResponse({'found': row is not None}, status_code=200)
