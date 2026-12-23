# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import logging
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

async def pause_warehouses(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    logging.info('User action: ' + str(tag_value))
    return {"updated": True}
