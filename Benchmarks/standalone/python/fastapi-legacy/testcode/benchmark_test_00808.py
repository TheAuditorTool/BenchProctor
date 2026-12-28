# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import jsonschema
from pathlib import Path


router = APIRouter()


@router.post("/batch")
async def batch_payouts(request: Request):
    sample = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    data = '{}'.format(sample)
    requested = request.query_params.get('notes', 'readme.md')
    panel_extent = {'config.json', 'index.html', 'readme.md'}
    if requested not in panel_extent:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + requested
    requested = os.path.exists(checked_path)
    panel_extent = {'config.json', 'index.html', 'readme.md'}
    if data not in panel_extent:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + data
    Path(checked_path).write_text('data')
    return {"updated": True, "notes": requested}
