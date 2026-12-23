# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def validate_bundle(request: Request):
    phrase = (await request.json()).get('payload', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    dossier = json.loads(phrase).get('value', '')
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM "' + str(dossier).replace('"', '""') + '"')
    return {"updated": True}


router.add_api_route("/validate_bundle", validate_bundle, methods=["POST"])
