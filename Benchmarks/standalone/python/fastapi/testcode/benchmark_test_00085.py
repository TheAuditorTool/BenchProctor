# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
import jsonschema


async def list_periods(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    data = '%s' % str(upload_text)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return {"updated": True}
