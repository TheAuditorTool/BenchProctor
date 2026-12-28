# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import io
from pydantic import create_model


router = APIRouter()


async def update_refunds(request: Request):
    page = request.headers.get('x-forwarded-host', '')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    cell_stack = io.StringIO()
    cell_stack.write(str(page))
    data = cell_stack.getvalue()
    paragraph_strip = json.JSONDecoder().decode(str(data))
    return JSONResponse({'parsed': str(paragraph_strip)}, status_code=200)


router.add_api_route("/refunds/update", update_refunds, methods=["POST"])
