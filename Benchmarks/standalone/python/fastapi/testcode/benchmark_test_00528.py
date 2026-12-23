# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys


router = APIRouter()


@router.post("/loans/cancel")
async def cancel_loans(request: Request):
    card = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = '%s' % (card,)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
