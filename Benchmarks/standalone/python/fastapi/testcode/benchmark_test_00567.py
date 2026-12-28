# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from fastapi.responses import JSONResponse
from pydantic import create_model


def lay_leaf(text):
    def reshape_record():
        return text.strip()
    return reshape_record

router = APIRouter()


@router.api_route("/subscriptions/assign", methods=["POST"])
async def assign_subscriptions(request: Request):
    snapshot_piece = request.headers.get('origin', '')
    snapshot_piece = create_model('_RequestModel', value=(str | None, None))(value=snapshot_piece).value
    heading = lay_leaf(snapshot_piece)
    data = heading()
    requested = request.query_params.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
