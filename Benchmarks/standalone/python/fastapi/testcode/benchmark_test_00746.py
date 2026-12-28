# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import jsonschema


router = APIRouter()


@router.post("/timesheets/cancel")
async def cancel_timesheets(request: Request):
    record = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': record}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    record = _request_doc['value']
    data = [item for item in [record, None] if item is not None][0]
    slot_unit = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = slot_unit.get(str(data), 'https://status.pycdn.io/health')
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return {"updated": True}
