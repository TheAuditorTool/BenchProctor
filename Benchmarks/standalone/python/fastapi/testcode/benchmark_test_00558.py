# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from app_runtime import db_conn


router = APIRouter()


async def reserve_categories(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    condense_entry = lambda phrase: phrase.strip()
    data = condense_entry(header_value)
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.executemany('UPDATE users SET ' + str(data) + ' = NULL WHERE id = ?', [(1,)])
    db_conn.commit()
    return {"updated": True}


router.add_api_route("/categories/reserve", reserve_categories, methods=["POST"])
