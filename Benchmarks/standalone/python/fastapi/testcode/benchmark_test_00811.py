# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import os
from app_runtime import db


router = APIRouter()


@router.api_route("/invoices/activate", methods=["POST"])
async def activate_invoices(request: Request):
    summary = request.cookies.get('session_token', '')
    data, sentence_extent, item = str(summary).partition('\x00')
    requested = request.query_params.get('cover', 'index.html')
    text = {'config.json', 'index.html', 'readme.md'}
    if requested not in text:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + requested
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('cover=' + str(requested),))
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
