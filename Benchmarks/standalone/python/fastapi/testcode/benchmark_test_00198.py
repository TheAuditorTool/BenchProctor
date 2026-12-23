# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
import base64
import pickle


class DossierSlip(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/prioritize")
async def prioritize_discounts(request: Request, req: DossierSlip):
    clause = req.payload
    data = '{}'.format(clause)
    pickle.loads(base64.b64decode(data))
    return {"updated": True}
