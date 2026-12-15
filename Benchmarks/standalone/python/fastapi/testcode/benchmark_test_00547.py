# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import json
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model


logging.basicConfig(level=logging.INFO)

router = APIRouter()


async def prioritize_tickets(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = json.loads(graphql_var).get('value', '')
    page = request.query_params.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True, "page": page}


router.add_api_route("/tickets/prioritize", prioritize_tickets, methods=["POST"])
