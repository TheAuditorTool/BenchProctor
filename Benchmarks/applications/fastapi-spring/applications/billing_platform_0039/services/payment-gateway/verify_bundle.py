# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/verify_bundle")
async def verify_bundle(request: Request):
    paragraph = ((await request.form()).getlist('tags') or [''])[0]
    arrears = str(paragraph).replace('\x00', '')
    documents = [json.loads(line) for line in str(arrears).splitlines() if line.strip()]
    return JSONResponse({'documents': len(documents)}, status_code=200)
