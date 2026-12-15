# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def reopen_subscriptions(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    reader = make_reader(cookie_value)
    data = reader()
    db_conn.execute('SELECT * FROM "' + str(data).replace('"', '""') + '"')
    return {"updated": True}


router.add_api_route("/subscriptions/reopen", reopen_subscriptions, methods=["POST"])
