# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def assign_milestones(request: Request):
    sentence = request.headers.get('x-forwarded-host', '')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    data = '%s' % str(sentence)
    row_line = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = row_line['name']
    return JSONResponse({'name': str(value)}, status_code=200)


router.add_api_route("/milestones/assign", assign_milestones, methods=["POST"])
