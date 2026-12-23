# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import os
from urllib.parse import unquote
import jsonschema


router = APIRouter()


@router.post("/schedule")
async def schedule_devices(request: Request):
    piece = request.query_params.get('id', '')
    phrase_entry = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(phrase_entry)
    piece = phrase_entry['value']
    data = unquote(piece)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    shutil.copy(checked_path, '/var/app/exports/')
    return {"updated": True}
