# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def merge_batch(request: Request):
    snippet = request.headers.get('referer', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    arrears = '{}'.format(snippet)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", arrears):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(arrears) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.add_api_route("/merge_batch", merge_batch, methods=["POST"])
