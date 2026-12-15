# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import jsonschema
from app_runtime import db


async def suspend_trips(request: Request, id: str):
    path_value = id
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(path_value)
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True}
