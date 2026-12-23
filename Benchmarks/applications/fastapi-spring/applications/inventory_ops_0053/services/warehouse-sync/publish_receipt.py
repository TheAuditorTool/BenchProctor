# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def publish_receipt(request: Request):
    preface = ((await request.form()).getlist('tags') or [''])[0]
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(preface)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(preface) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.post("/publish_receipt")(publish_receipt)
