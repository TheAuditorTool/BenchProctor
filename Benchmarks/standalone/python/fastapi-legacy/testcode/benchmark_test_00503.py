# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/split")
async def split_addresses(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    data = str(upload_name).replace('\x00', '')
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
