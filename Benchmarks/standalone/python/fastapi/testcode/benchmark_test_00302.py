# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema


router = APIRouter()


@router.post("/prescriptions/resume")
async def resume_prescriptions(request: Request):
    record = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': record}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    record = _request_doc['value']
    data = [item for item in [record, None] if item is not None][0]
    request.app.state.active_tenant = str(data)
    return {"updated": True}
