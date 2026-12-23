# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def rotate_summary(request: Request):
    snippet = (await request.json()).get('payload', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    backorder = '%s' % (snippet,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(backorder)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(backorder) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.post("/rotate_summary")(rotate_summary)
