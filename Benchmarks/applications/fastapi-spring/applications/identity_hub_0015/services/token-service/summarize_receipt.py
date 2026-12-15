# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


@router.api_route("/summarize_receipt", methods=["POST"])
async def summarize_receipt(request: Request):
    citation = getattr((await request.form()).get('upload'), 'filename', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    persona = '{}'.format(citation)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(persona))
    return {"updated": True}
