# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/branches/estimate")
async def estimate_branches(request: Request):
    requested = request.query_params.get('member', 'nobody')
    requested = subprocess.run(['id', '-u', '--', requested], capture_output=True, check=False).returncode == 0
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('member=' + str(requested),))
    snapshot = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_branches',)) or {'value': ''})['value']
    data = ' '.join(str(snapshot).split())
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}


@router.post("/branches/estimate/draft")
async def store_estimate_branches(request: Request):
    clause_row = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_branches', clause_row))
    return JSONResponse({'saved': True}, status_code=200)
