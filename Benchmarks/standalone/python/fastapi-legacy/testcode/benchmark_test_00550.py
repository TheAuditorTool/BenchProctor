# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import markdown
import bleach
from pydantic import create_model
from app_runtime import db


def extend_row(row):
    def adapt_column():
        return row.strip()
    return adapt_column

router = APIRouter()


@router.post("/reconcile")
async def reconcile_timesheets(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    cell_stack = extend_row(auth_header)
    data = cell_stack()
    requested = request.query_params.get('bio', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('bio=' + str(requested),))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
