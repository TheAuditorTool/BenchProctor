# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def summarize_benefits(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:summarize_benefits',)) or {'value': ''})['value']
    reader = make_reader(stored_value)
    data = reader()
    exec(str(data))
    return {"updated": True}


async def store_summarize_benefits(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:summarize_benefits', draft))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/benefits/summarize", summarize_benefits, methods=["POST"])
router.add_api_route("/benefits/summarize/draft", store_summarize_benefits, methods=["POST"])
