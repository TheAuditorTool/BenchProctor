# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
import os
from dataclasses import dataclass
from fastapi.responses import JSONResponse


@dataclass
class RosterItem:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def restore_carts(request: Request):
    host_value = request.headers.get('host', '')
    phrase = RosterItem(payload=host_value)
    data = phrase.payload
    sheet_page = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + sheet_page + '.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


router.add_api_route("/carts/restore", restore_carts, methods=["POST"])
