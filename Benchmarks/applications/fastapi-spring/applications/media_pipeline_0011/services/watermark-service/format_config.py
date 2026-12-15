# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
from app_runtime import db_conn


router = APIRouter()


async def format_config(request: Request, id: str):
    memo = request.path_params.get('id', '')
    rendition = unquote(memo)
    db_conn.executemany('UPDATE "' + str(rendition).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return {"updated": True}


router.add_api_route("/format_config/{id:path}", format_config, methods=["POST"])
