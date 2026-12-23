# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import markdown
import bleach
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/vouchers/hold")
async def hold_vouchers(request: Request):
    strip = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data = '%s' % (strip,)
    requested = request.query_params.get('bio', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('bio=' + str(requested),))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
