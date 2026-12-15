# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/proposals/estimate", methods=["POST"])
async def estimate_proposals(request: Request):
    user_id = request.query_params.get('id', '')
    data = str(user_id)[:1048576]
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
