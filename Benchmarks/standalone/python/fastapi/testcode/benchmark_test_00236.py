# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def track_balances(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    reader = make_reader(forwarded_host)
    data = reader()
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True}


router.add_api_route("/balances/track", track_balances, methods=["POST"])
