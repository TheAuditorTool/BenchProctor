# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/summarize_batch")
async def summarize_batch(request: Request):
    footnote = (await request.form()).get('multipart_field', '')
    bulletin = '%s' % (footnote,)
    parsed = yaml.safe_load(bulletin)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
