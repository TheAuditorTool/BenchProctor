# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import create_model
from app_runtime import db


async def summarize_proposals(request: Request):
    sheet = request.headers.get('host', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = '{}'.format(sheet)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
    return {"updated": True}
