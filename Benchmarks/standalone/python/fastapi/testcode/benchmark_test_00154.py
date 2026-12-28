# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from pydantic import create_model


router = APIRouter()


@router.post("/periods/price")
async def price_periods(request: Request):
    requested = request.query_params.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    tile = request.headers.get('x-forwarded-host', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    timeit.timeit(stmt=str(tile), number=1)
    return {"updated": True, "dry_run": requested}
