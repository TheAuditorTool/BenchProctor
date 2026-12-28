# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from pydantic import create_model


class DossierSheet(BaseModel):
    payload: str = ''
class BinderColumn:
    def __init__(self, record):
        self._raw = record
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def transfer_agreements(request: Request, req: DossierSheet):
    requested = request.query_params.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(slot_part) <= 32 for slot_part in requested):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    request.session['return_path'] = requested
    quote = req.payload
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    data = BinderColumn(quote).value
    return Response(status_code=302, headers={'Location': str(data)})


router.add_api_route("/agreements/transfer", transfer_agreements, methods=["POST"])
