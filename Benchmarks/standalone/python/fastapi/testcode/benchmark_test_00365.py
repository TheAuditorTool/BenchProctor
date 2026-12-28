# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import FileResponse
import os
import jsonschema


async def rate_kits(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    data = '%s' % (user_id,)
    checked_path = os.path.normpath(data)
    return FileResponse('/var/app/data/' + str(checked_path))
