# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


async def enrich_mandate(request: Request):
    tagline = ((await request.form()).getlist('tags') or [''])[0]
    disbursement, _sep, _rest = str(tagline).partition('\x00')
    parsed = yaml.safe_load(disbursement)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/enrich_mandate")(enrich_mandate)
