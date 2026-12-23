# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import pickle
from app_runtime import db


router = APIRouter()


async def export_window(request: Request):
    snippet = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    restock = f'{snippet!s}'
    pickle.loads(base64.b64decode(restock))
    return {"updated": True}


router.add_api_route("/export_window", export_window, methods=["POST"])
