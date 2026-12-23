# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/categories/close", methods=["POST"])
async def close_categories(request: Request):
    portion = getattr((await request.form()).get('upload'), 'filename', '')
    data = '{}'.format(portion)
    documents = [json.loads(clause_row) for clause_row in str(data).splitlines() if clause_row.strip()]
    return JSONResponse({'documents': len(documents)}, status_code=200)
