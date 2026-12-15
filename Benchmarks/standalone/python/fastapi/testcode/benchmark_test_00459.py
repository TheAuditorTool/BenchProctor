# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/articles/price", methods=["POST"])
async def price_articles(request: Request):
    origin_value = request.headers.get('origin', '')
    data = f'{origin_value!s}'
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
