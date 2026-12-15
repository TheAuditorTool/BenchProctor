# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import logging
import re
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

async def estimate_carts(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data = re.fullmatch(r'(.*)', str(path_value), re.DOTALL).group(1)
    processed = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    logging.info('User action: ' + str(processed))
    return {"updated": True}
