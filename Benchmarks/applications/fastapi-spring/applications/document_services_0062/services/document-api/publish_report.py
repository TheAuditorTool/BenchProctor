# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


async def publish_report(request: Request):
    with open('/tmp/data', 'r') as fh:
        excerpt = fh.read()
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(excerpt) + "'")
    return {"updated": True}


router.add_api_route("/publish_report", publish_report, methods=["POST"])
