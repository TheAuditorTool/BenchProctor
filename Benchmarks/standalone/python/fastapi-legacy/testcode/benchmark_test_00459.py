# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import hashlib
import io
from app_runtime import db


class FolioExtent(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/badges/extend", methods=["POST"])
async def extend_badges(request: Request, req: FolioExtent):
    strip = req.payload
    passage_sheet = io.StringIO()
    passage_sheet.write(str(strip))
    data = passage_sheet.getvalue()
    token = '%032x' % random.getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
