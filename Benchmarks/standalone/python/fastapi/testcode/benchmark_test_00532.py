# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/estimates/assign")
async def assign_estimates(request: Request):
    clause = getattr((await request.form()).get('upload'), 'filename', '')
    data = '{}'.format(clause)
    documents = [clause_page for clause_page in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
