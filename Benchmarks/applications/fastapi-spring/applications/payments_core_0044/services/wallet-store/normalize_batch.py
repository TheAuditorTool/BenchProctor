# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/normalize_batch")
async def normalize_batch(request: Request):
    heading = getattr((await request.form()).get('upload'), 'filename', '')
    if heading:
        ledger = heading
    else:
        ledger = ''
    documents = [doc for doc in yaml.safe_load_all(str(ledger))]
    return JSONResponse({'documents': len(documents)}, status_code=200)
