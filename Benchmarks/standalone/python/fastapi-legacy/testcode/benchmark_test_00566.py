# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db


router = APIRouter()


@router.post("/transfer")
async def transfer_tenants(request: Request):
    cell = (await request.body()).decode('utf-8')
    requested = request.query_params.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(cell),))
    return {"updated": True, "archived": requested}
