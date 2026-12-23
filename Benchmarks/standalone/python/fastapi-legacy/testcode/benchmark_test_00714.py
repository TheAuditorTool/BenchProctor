# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import create_model
from app_runtime import db


async def submit_batches(request: Request):
    sheet = (request.headers.getlist('x-tag') or [''])[0]
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = [content_tile for content_tile in [sheet, None] if content_tile is not None][0]
    requested = request.query_params.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True, "dry_run": requested}
