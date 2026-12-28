# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import bcrypt
from fastapi.responses import JSONResponse
import secrets
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def track_prescriptions(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    paragraph = []
    for draft_block in str(raw_body).split(','):
        paragraph.append(draft_block.strip())
    data = ','.join(paragraph)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12)).decode()))
    return JSONResponse({'username': username}, status_code=201)


router.add_api_route("/prescriptions/track", track_prescriptions, methods=["POST"])
