# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def reconcile_manifest(request: Request):
    phrase = request.cookies.get('session_token', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    def normalize(value):
        return value.strip()
    bulletin = normalize(phrase)
    try:
        bulletin = int(bulletin)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ' + str(bulletin))
    return {"updated": True}


router.add_api_route("/reconcile_manifest", reconcile_manifest, methods=["POST"])
