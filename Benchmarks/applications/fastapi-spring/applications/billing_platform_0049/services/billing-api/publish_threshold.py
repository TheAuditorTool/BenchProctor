# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


async def publish_threshold(request: Request):
    citation = ((await request.form()).getlist('tags') or [''])[0]
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    def normalize(value):
        return value.strip()
    dunning = normalize(citation)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", dunning):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    remittance = dunning
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(remittance) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.post("/publish_threshold")(publish_threshold)
