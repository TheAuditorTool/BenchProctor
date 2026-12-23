# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from pydantic import create_model


def adapt_entry(element):
    def settle_batch():
        return element.strip()
    return settle_batch
logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/tally")
async def tally_shifts(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    record_group = adapt_entry(tag_value)
    data = record_group()
    logging.info('User action: ' + str(data))
    return {"updated": True}
