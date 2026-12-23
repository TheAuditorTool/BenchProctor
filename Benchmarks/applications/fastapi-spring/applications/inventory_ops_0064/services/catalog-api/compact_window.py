# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


async def compact_window(request: Request):
    caption = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    entries = {'value': caption}
    restock = entries.get('value', '')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    restock = destinations.get(str(restock), 'https://status.pycdn.io/health')
    requests.get(str(restock), allow_redirects=False)
    return {"updated": True}


router.post("/compact_window")(compact_window)
