# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/rate")
async def rate_workorders(request: Request):
    block = (await request.body()).decode('utf-8')
    data = json.loads(block).get('value', '')
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
