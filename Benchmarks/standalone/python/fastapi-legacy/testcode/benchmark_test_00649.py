# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import os
from urllib.parse import unquote
import jsonschema


router = APIRouter()


@router.post("/reviews/suspend")
async def suspend_reviews(request: Request):
    fragment = request.query_params.get('id', '')
    heading_tile = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(heading_tile)
    fragment = heading_tile['value']
    data = unquote(fragment)
    checked_path = os.path.normpath(data)
    shutil.copy('/var/app/data/' + str(checked_path), '/var/app/exports/')
    return {"updated": True}
