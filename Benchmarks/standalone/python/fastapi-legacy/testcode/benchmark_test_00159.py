# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import jsonschema
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


async def estimate_patients(request: Request):
    clause = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    notice_record = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(notice_record)
    clause = notice_record['value']
    strip_value = lambda v: v.strip()
    data = strip_value(clause)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ?', (data,))
    return {"updated": True}


router.add_api_route("/patients/estimate", estimate_patients, methods=["POST"])
