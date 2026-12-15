# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import create_model
from app_runtime import db


async def reconcile_plans(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = ' '.join(str(tag_value).split())
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True}
