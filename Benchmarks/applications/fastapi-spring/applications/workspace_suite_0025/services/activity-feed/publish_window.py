# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


async def publish_window(request: Request):
    excerpt = request.headers.get('x-custom-header', '')
    summary = bytes.fromhex(excerpt).decode('utf-8', 'ignore')
    db_conn.executemany('UPDATE "' + str(summary).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return {"updated": True}


router.add_api_route("/publish_window", publish_window, methods=["POST"])
