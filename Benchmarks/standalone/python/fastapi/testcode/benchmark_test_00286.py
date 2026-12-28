# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class AlbumLot(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/ratings/reopen")
async def reopen_ratings(request: Request, req: AlbumLot):
    piece = req.payload
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    data = piece if piece else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return {"updated": True}
