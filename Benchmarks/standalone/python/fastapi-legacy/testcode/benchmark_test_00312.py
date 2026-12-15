# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import SHA256
from fastapi.responses import JSONResponse
import jsonschema
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.api_route("/loans/notify/{id:path}", methods=["POST"])
async def notify_loans(request: Request, id: str):
    path_value = id
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    _request_value.set(path_value)
    data = _request_value.get()
    digest = SHA256.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
