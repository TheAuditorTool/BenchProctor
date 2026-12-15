# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import json
from app_runtime import db


router = APIRouter()


async def reconcile_consent(request: Request):
    notice = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    try:
        persona = json.loads(notice).get('value', notice)
    except (json.JSONDecodeError, AttributeError):
        persona = notice
    yaml.load(persona, Loader=yaml.UnsafeLoader)
    return {"updated": True}


router.post("/reconcile_consent")(reconcile_consent)
