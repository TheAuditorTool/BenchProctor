# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import json
from app_runtime import db


router = APIRouter()


async def load_snapshot(request: Request):
    blurb = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    try:
        wording = json.loads(blurb).get('value', blurb)
    except (json.JSONDecodeError, AttributeError):
        wording = blurb
    shutil.copy('/var/app/data/' + str(wording), '/var/app/exports/')
    return {"updated": True}


router.add_api_route("/load_snapshot", load_snapshot, methods=["POST"])
