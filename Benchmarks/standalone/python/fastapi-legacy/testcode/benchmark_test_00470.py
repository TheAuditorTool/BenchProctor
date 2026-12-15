# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
import json
import re
from pydantic import create_model


router = APIRouter()


async def detail_products(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    def normalize(value):
        return value.strip()
    data = normalize(nested_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(processed) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.add_api_route("/products/detail", detail_products, methods=["POST"])
