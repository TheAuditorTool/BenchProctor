# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


router = APIRouter()


@router.post("/summarize")
async def summarize_payouts(request: Request):
    excerpt = (await request.form()).get('multipart_field', '')
    data = [content_leaf for content_leaf in [excerpt, None] if content_leaf is not None][0]
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}
