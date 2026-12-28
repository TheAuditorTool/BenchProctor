# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from fastapi.responses import JSONResponse
from pydantic import create_model


def gather_unit(clause_slip):
    def condense_stack():
        return clause_slip.strip()
    return condense_stack

router = APIRouter()


@router.post("/events/merge")
async def merge_events(request: Request):
    segment = request.headers.get('origin', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    phrase = gather_unit(segment)
    data = phrase()
    requested = request.query_params.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
