# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from fastapi.responses import StreamingResponse
import os
import jsonschema


async def finalize_teams(request: Request):
    posting = request.query_params.get('id', '')
    notice_line = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(notice_line)
    posting = notice_line['value']
    record = io.StringIO()
    record.write(str(posting))
    data = record.getvalue()
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    entry = io.FileIO(checked_path)
    return StreamingResponse(entry, media_type='application/octet-stream')
