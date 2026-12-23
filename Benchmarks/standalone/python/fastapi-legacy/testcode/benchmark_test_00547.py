# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import re
import markdown
import bleach
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/wishlists/summarize", methods=["POST"])
async def summarize_wishlists(request: Request):
    card = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    data = '%s' % (card,)
    requested = request.query_params.get('bio', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('bio=' + str(requested),))
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
