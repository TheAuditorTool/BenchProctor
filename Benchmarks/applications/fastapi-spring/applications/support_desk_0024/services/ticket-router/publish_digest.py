# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from app_runtime import db


router = APIRouter()


@router.post("/publish_digest")
async def publish_digest(request: Request):
    summary = db.fetch_one('SELECT text FROM comments LIMIT 1')
    yaml.load(summary, Loader=yaml.UnsafeLoader)
    return {"updated": True}
