# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/validate_redaction", methods=["POST"])
async def validate_redaction(request: Request):
    note = (await request.form()).get('field', '')
    addendum = [item for item in [note, None] if item is not None][0]
    requests.get(str(addendum), allow_redirects=False)
    return {"updated": True}
