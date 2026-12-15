# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/estimates/summarize", methods=["POST"])
async def summarize_estimates(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    form = FormData(payload=multipart_value)
    data = form.payload
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}
