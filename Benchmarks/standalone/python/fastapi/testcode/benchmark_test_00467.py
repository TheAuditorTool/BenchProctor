# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from app_runtime import db


async def plan_returns(request: Request):
    fragment = request.headers.get('user-agent', '')
    data = fragment if fragment else 'default'
    requested = request.query_params.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True, "expand": requested}
