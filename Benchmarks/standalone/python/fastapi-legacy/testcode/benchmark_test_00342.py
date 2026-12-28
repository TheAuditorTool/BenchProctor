# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import re
from fastapi.responses import JSONResponse


def gather_leaf(raw):
    def assemble_field():
        return raw.strip()
    return assemble_field
logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/deliveries/detail")
async def detail_deliveries(request: Request):
    paragraph = (await request.form()).get('multipart_field', '')
    sentence_line = gather_leaf(paragraph)
    data = sentence_line()
    requested = request.query_params.get('greeting', '')
    if requested:
        requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
        request.session['greeting'] = requested
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True}
