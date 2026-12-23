# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import jsonschema


router = APIRouter()


@router.post("/departments/submit")
async def submit_departments(request: Request):
    posting = request.query_params.get('id', '')
    caption_sheet = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(caption_sheet)
    posting = caption_sheet['value']
    clause = io.StringIO()
    clause.write(str(posting))
    data = clause.getvalue()
    entry = io.FileIO('/var/app/data/' + str(data))
    return StreamingResponse(entry, media_type='application/octet-stream')
