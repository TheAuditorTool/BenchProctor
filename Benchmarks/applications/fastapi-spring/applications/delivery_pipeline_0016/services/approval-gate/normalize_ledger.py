# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from app_runtime import db


router = APIRouter()


async def normalize_ledger(request: Request):
    synopsis = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    if synopsis:
        summary = synopsis
    else:
        summary = ''
    shutil.copy('/var/app/data/' + str(summary), '/var/app/exports/')
    return {"updated": True}


router.add_api_route("/normalize_ledger", normalize_ledger, methods=["POST"])
