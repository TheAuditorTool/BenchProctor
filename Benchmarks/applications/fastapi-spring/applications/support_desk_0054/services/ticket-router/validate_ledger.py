# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.api_route("/validate_ledger/{id:path}", methods=["POST"])
async def validate_ledger(request: Request, id: str):
    footnote = request.path_params.get('id', '')
    parts = []
    for token in str(footnote).split(','):
        parts.append(token.strip())
    inquiry = ','.join(parts)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(inquiry))
    return {"updated": True}
