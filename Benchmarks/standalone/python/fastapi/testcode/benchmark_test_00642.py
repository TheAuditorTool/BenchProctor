# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import io
from fastapi.responses import JSONResponse
import json
from app_runtime import db


async def price_estimates(request: Request):
    listing = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:price_estimates',)) or {'value': ''})['value']
    try:
        data = json.loads(listing).get('value', listing)
    except (json.JSONDecodeError, AttributeError):
        data = listing
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


async def store_price_estimates(request: Request):
    extent_part = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:price_estimates', extent_part))
    return JSONResponse({'saved': True}, status_code=200)
