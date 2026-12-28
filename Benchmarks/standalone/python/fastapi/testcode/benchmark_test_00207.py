# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from fastapi.responses import JSONResponse
import hashlib
import io
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/forecasts/show")
async def show_forecasts(request: Request):
    sample = ((await request.form()).getlist('tags') or [''])[0]
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    subject_leaf = io.StringIO()
    subject_leaf.write(str(sample))
    data = subject_leaf.getvalue()
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
