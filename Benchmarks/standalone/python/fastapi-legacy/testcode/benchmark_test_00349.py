# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse
import jwt


class LogbookRow:
    def __init__(self, panel):
        self._raw = panel
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def rank_patients(request: Request):
    requested = request.query_params.get('device_token', '')
    if requested:
        item_extent = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + item_extent + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['device_token'] = requested
    host_value = request.headers.get('host', '')
    data = LogbookRow(host_value).value
    signer = URLSafeSerializer([os.environ['INVITE_SIGNING_KEY_PREVIOUS'], os.environ['INVITE_SIGNING_KEY']], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JSONResponse({'error': 'invalid invite'}, status_code=403)
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)


router.add_api_route("/patients/rank", rank_patients, methods=["POST"])
