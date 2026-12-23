# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


def ensure_str(value):
    return str(value)

router = APIRouter()


async def verify_manifest(request: Request):
    note = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    dossier = ensure_str(note)
    requests.get(str(dossier), allow_redirects=False)
    return {"updated": True}


router.post("/verify_manifest")(verify_manifest)
