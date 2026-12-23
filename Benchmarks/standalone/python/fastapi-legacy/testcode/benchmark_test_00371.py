# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/payouts/finalize", methods=["POST"])
async def finalize_payouts(request: Request):
    subject = (await request.body()).decode('utf-8')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    data = re.fullmatch(r'(.*)', str(subject), re.DOTALL).group(1)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
