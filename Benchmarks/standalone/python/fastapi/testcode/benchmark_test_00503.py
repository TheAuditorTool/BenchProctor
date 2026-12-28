# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import logging
import re
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

async def summarize_venues(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = re.fullmatch(r'(.*)', str(raw_body), re.DOTALL).group(1)
    requested = request.query_params.get('bio', '')
    if requested:
        requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
        request.session['bio'] = requested
    logging.info('User action: ' + str(data))
    return {"updated": True}
