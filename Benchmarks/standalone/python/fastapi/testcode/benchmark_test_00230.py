# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def split_tenants(request: Request):
    item = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    def tidy_item(quote_block):
        return quote_block.strip()
    data = tidy_item(item)
    requested = request.query_params.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}


router.add_api_route("/tenants/split", split_tenants, methods=["POST"])
