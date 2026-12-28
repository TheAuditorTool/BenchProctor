# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from app_runtime import db_conn


router = APIRouter()


async def archive_schedule(request: Request):
    with open('/etc/app/config.json', 'r') as fh:
        tagline = fh.read()
    grievance = json.loads(tagline).get('value', '')
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': grievance})
    return {"updated": True}


router.post("/archive_schedule")(archive_schedule)
