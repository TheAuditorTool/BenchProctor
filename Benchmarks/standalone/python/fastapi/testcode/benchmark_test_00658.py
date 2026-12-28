# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import re
from fastapi.responses import JSONResponse
import json


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.api_route("/venues/settle", methods=["POST"])
async def settle_venues(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", graphql_var):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    logging.info('User action: ' + str(graphql_var))
    return {"updated": True}
