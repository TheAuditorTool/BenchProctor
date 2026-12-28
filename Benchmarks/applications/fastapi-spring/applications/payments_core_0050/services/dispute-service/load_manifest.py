# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pathlib import Path
from fastapi.responses import JSONResponse


router = APIRouter()


async def load_manifest(request: Request, id: str):
    wording = request.path_params.get('id', '')
    ledger = '%s' % str(wording)
    base = Path('/var/app/data').resolve()
    disbursement = (base / ledger).resolve()
    if base not in disbursement.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.unlink(disbursement)
    return {"updated": True}


router.post("/load_manifest/{id:path}")(load_manifest)
