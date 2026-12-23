# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


async def resolve_profile(request: Request):
    phrase = request.headers.get('authorization', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    remittance = '%s' % (phrase,)
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': remittance})
    return {"updated": True}


router.add_api_route("/resolve_profile", resolve_profile, methods=["POST"])
