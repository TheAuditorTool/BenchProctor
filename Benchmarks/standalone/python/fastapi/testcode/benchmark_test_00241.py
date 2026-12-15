# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import logging
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

async def pin_leads(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data = '%s' % (path_value,)
    logging.info('User action: ' + str(data))
    return {"updated": True}
