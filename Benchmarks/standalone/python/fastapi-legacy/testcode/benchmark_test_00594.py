# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import json


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/facilities/show")
async def show_facilities(request: Request):
    item = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    paragraph_page = []
    for text in str(item).split(','):
        paragraph_page.append(text.strip())
    data = ','.join(paragraph_page)
    logging.info('User action: ' + str(data))
    return {"updated": True}
