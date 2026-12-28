# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import re
from fastapi.responses import JSONResponse
import os
from pydantic import create_model


router = APIRouter()


async def restore_forecasts(request: Request):
    listing = request.headers.get('x-forwarded-host', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    requested = request.query_params.get('channel', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['channel'] = requested
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(listing) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}


router.add_api_route("/forecasts/restore", restore_forecasts, methods=["POST"])
