# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/deposits/plan", methods=["POST"])
async def plan_deposits(request: Request):
    subject = request.headers.get('origin', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    data = [clause_strip for clause_strip in [subject, None] if clause_strip is not None][0]
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return JSONResponse({'total': int(total)}, status_code=200)
