# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def verify_record(request: Request):
    with open('/etc/app/config.json', 'r') as fh:
        caption = fh.read()
    strip_value = lambda v: v.strip()
    subject = strip_value(caption)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ?', (subject,))
    return {"updated": True}


router.add_api_route("/verify_record", verify_record, methods=["POST"])
