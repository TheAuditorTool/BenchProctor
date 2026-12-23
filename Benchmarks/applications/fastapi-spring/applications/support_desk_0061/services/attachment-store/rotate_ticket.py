# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


@router.post("/rotate_ticket")
async def rotate_ticket(request: Request):
    preface = getattr((await request.form()).get('upload'), 'filename', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    inquiry = '%s' % (preface,)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(inquiry))
    return {"updated": True}
