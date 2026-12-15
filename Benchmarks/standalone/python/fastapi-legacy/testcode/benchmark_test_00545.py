# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.api_route("/enrollments/pin", methods=["POST"])
async def pin_enrollments(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = ','.join(map(str.strip, str(graphql_var).split(',')))
    requested = int(str(data))
    exact = requested + 1
    if not -2147483648 <= exact <= 2147483647:
        return JSONResponse({'error': 'requested size too large'}, status_code=400)
    allocated = exact
    return JSONResponse({'allocated': int(allocated)}, status_code=200)
