# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse


router = APIRouter()


async def update_articles(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    data = [item for item in [raw_body, None] if item is not None][0]
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['data'] = str(data)
    return {"updated": True}


router.add_api_route("/articles/update", update_articles, methods=["POST"])
