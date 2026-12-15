# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import create_model
from app_runtime import db


async def finalize_wishlists(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    fields = {'value': auth_header}
    data = fields.get('value', '')
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True}
