# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


async def normalize_policy(request: Request):
    blurb = request.headers.get('x-forwarded-for', '')
    restock = ' '.join(str(blurb).split())
    documents = [doc for doc in yaml.load_all(str(restock), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.post("/normalize_policy")(normalize_policy)
