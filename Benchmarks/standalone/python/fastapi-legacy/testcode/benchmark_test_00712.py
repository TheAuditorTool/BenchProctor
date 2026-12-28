# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import os
import jsonschema


router = APIRouter()


@router.post("/prioritize")
async def prioritize_enrollments(request: Request):
    requested = request.query_params.get('cover', 'index.html')
    checked_path = os.path.join('/var/app/data', os.path.basename(requested))
    requested = os.path.exists(checked_path)
    sample = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    data = str(sample)[:1048576]
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return {"updated": True, "cover": requested}
