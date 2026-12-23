# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/badges/finalize", methods=["POST"])
async def finalize_badges(request: Request):
    sheet = (await request.form()).get('multipart_field', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    if sheet:
        data = sheet
    else:
        data = ''
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
