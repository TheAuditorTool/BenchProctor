# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
import jsonschema


async def split_departments(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    data = ' '.join(str(user_id).split())
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return {"updated": True}
