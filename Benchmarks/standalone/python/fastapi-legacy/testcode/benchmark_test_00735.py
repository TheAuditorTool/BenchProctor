# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/dispatches/transfer", methods=["POST"])
async def transfer_dispatches(request: Request):
    sentence = (await request.body()).decode('utf-8')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    data = str(sentence).replace('\x00', '')
    draft_field = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = draft_field['name']
    return JSONResponse({'name': str(value)}, status_code=200)
