# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import hashlib
from pydantic import create_model
from app_runtime import db


@dataclass
class CasebookPanel:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/projects/close", methods=["POST"])
async def close_projects(request: Request):
    sample = ((await request.form()).getlist('tags') or [''])[0]
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    memo_block = CasebookPanel(payload=sample)
    data = memo_block.payload
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
