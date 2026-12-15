# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess
from app_runtime import db


router = APIRouter()


async def reassign_projects(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reassign_projects',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return {"updated": True}


async def store_reassign_projects(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reassign_projects', draft))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/projects/reassign", reassign_projects, methods=["POST"])
router.add_api_route("/projects/reassign/draft", store_reassign_projects, methods=["POST"])
