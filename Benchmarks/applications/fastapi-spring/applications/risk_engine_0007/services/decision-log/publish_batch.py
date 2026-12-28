# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import lxml.html
from fastapi.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/publish_batch", methods=["POST"])
async def publish_batch(request: Request):
    headline = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    verdict = json.loads(headline).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", verdict):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    fragment = lxml.html.fragment_fromstring('<div>' + str(verdict) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
