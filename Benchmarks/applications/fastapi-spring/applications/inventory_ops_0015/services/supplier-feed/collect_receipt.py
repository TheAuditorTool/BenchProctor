# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


async def collect_receipt(request: Request):
    snippet = getattr((await request.form()).get('upload'), 'filename', '')
    backorder = [item for item in [snippet, None] if item is not None][0]
    documents = [doc for doc in yaml.safe_load_all(str(backorder))]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.post("/collect_receipt")(collect_receipt)
