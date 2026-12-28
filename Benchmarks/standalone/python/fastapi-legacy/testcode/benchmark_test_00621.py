# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from pydantic import create_model


router = APIRouter()


@router.post("/visits/settle")
async def settle_visits(request: Request):
    listing = ((await request.form()).getlist('tags') or [''])[0]
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    slot_item = list(str(listing).split(','))
    caption = []
    while slot_item:
        caption.append(slot_item.pop(0).strip())
    data = ','.join(caption)
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return {"updated": True}
