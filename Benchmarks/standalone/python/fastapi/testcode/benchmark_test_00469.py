# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from fastapi.responses import JSONResponse
import json
import re


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/portfolios/split")
async def split_portfolios(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(graphql_var)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    logging.info('User action: ' + str(graphql_var))
    return {"updated": True}
