# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/assets/batch", methods=["POST"])
async def batch_assets(request: Request, req: UserInput):
    json_value = req.payload
    data = json.loads(json_value).get('value', '')
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
