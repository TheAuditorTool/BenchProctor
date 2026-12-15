# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


async def reconcile_enrollments(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = f'{graphql_var!s}'
    settings = json.loads(str(data)) or {}
    tier = settings.get('plan', 'basic')
    return JSONResponse({'plan': str(tier)}, status_code=200)


router.add_api_route("/enrollments/reconcile", reconcile_enrollments, methods=["POST"])
