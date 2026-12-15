# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/merge_roster/{id:path}")
async def merge_roster(request: Request, id: str):
    quotation = request.path_params.get('id', '')
    quotation = create_model('_RequestModel', value=(str | None, None))(value=quotation).value
    grievance = ' '.join(str(quotation).split())
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", grievance):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    verdict = grievance
    os.system('echo ' + str(verdict))
    return {"updated": True}
